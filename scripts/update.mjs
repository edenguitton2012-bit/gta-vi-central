// Collecte les flux RSS/Atom, classe les articles et écrit site/data/live.json
import {XMLParser} from 'fast-xml-parser';
import fs from 'node:fs';

const gn=(q,l='fr')=>`https://news.google.com/rss/search?q=${encodeURIComponent(q)}&hl=${l==='fr'?'fr&gl=FR&ceid=FR:fr':'en-US&gl=US&ceid=US:en'}`;
export const FEEDS=[
 {name:'Rockstar Games (via Google Actualités)',url:gn('site:rockstargames.com "Grand Theft Auto VI" when:30d','en')},
 {name:'Google Actualités FR',url:gn('"GTA 6" OR "GTA VI" when:7d')},
 {name:'Google Actualités : glitchs',url:gn('"GTA 6" glitch when:7d','en')},
 {name:'Reddit r/GTA6',url:'https://www.reddit.com/r/GTA6/top/.rss?t=day',community:true},
 {name:'Reddit r/GTA6 : glitchs',url:'https://www.reddit.com/r/GTA6/search.rss?q=glitch&restrict_sr=1&sort=new',community:true},
 {name:'GameRant',url:'https://gamerant.com/feed/'},
 {name:'Dexerto',url:'https://www.dexerto.com/feed/'},
 {name:'VG247',url:'https://www.vg247.com/feed'},
];
const parser=new XMLParser({ignoreAttributes:false,attributeNamePrefix:'@',processEntities:true,htmlEntities:true});
const arr=x=>x==null?[]:Array.isArray(x)?x:[x];
const txt=x=>String(x?.['#text']??x??'').trim();
const strip=s=>s.replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim();
const https=u=>typeof u==='string'&&u.startsWith('https://')?u:undefined;
const host=u=>{try{return new URL(u).hostname.replace(/^www\./,'')}catch{return ''}};
const OFFICIAL=['rockstargames.com','blog.playstation.com','take2games.com','news.xbox.com'];
export const isOfficial=u=>OFFICIAL.some(d=>host(u)===d||host(u).endsWith('.'+d));
export function classify(title,sourceUrl,community){
 if(community)return 'communauté';               // Reddit n'est jamais « officiel »
 if(/\b(leak|leaks|leaked|datamin\w*|fuite|fuites)\b/i.test(title))return 'leak';
 if(/\b(rumou?rs?|rumeurs?|reportedly|allegedly|aurait|serait|pourrait|insider)\b/i.test(title))return 'rumeur';
 if(isOfficial(sourceUrl))return 'officiel';
 return 'presse';
}
export const isGta=s=>/\b(GTA ?(6|VI)\b|Grand Theft Auto ?(6|VI)\b)/i.test(s);
export const isGlitch=s=>/\b(glitch\w*|duplicat\w*|duplication|exploit|god ?mode|bug)\b/i.test(s);
const hash=s=>{let h=5381;for(const c of s)h=((h<<5)+h+c.charCodeAt(0))>>>0;return h.toString(36)};

export function parseFeed(xml,feed){
 const d=parser.parse(xml);
 const items=arr(d?.rss?.channel?.item), entries=arr(d?.feed?.entry);
 if(!d?.rss&&!d?.feed)throw new Error('pas un flux RSS/Atom');
 return [...items,...entries].map(it=>{
  let title=strip(txt(it.title));
  const link=https(txt(it.link))||https(arr(it.link).find(l=>!l['@rel']||l['@rel']==='alternate')?.['@href']);
  const srcName=txt(it.source)||feed.name, srcUrl=it.source?.['@url']||link;
  if(txt(it.source)&&title.endsWith(' - '+srcName))title=title.slice(0,-(srcName.length+3));
  const date=new Date(txt(it.pubDate)||txt(it.published)||txt(it.updated)||0);
  const html=txt(it['content:encoded'])||txt(it.content)||txt(it.description);
  const image=https(arr(it['media:content'])[0]?.['@url'])||https(arr(it['media:thumbnail'])[0]?.['@url'])
   ||https(String(it.enclosure?.['@type']||'').startsWith('image')?it.enclosure['@url']:undefined)
   ||https(/<img[^>]+src="([^"]+)"/i.exec(html)?.[1]?.replace(/&amp;/g,'&'));
  if(!title||!link||isNaN(date)||!date.getTime())return null;
  if(!feed.community||!/reddit\.com\/r\/GTA6/i.test(feed.url)){if(!isGta(title))return null}
  return {id:'l-'+hash(title.toLowerCase().replace(/[^a-z0-9à-ÿ]/g,'')),type:classify(title,srcUrl,feed.community),
   date:date.toISOString(),title,text:'',image,glitch:isGlitch(title),src:[{n:srcName,u:link}]};
 }).filter(Boolean);
}
async function get(u){
 const r=await fetch(u,{headers:{'user-agent':'GTAVICentral/1.0 (personal news reader)'},signal:AbortSignal.timeout(20000)});
 if(!r.ok)throw new Error('HTTP '+r.status);return r.text();
}
async function ogImage(u){ // vignette de l'article quand le flux n'en fournit pas
 if(host(u)==='news.google.com'||host(u).endsWith('reddit.com'))return;
 try{const h=(await get(u)).slice(0,200000);return https(/<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)/i.exec(h)?.[1]?.replace(/&amp;/g,'&'))}catch{}
}
export async function collect(previous,fetcher=get,now=Date.now()){
 const sources=[],found=[];
 for(const f of FEEDS){try{const l=parseFeed(await fetcher(f.url),f);found.push(...l);sources.push({name:f.name,ok:true,count:l.length})}
  catch(e){sources.push({name:f.name,ok:false,count:0,error:String(e.message)})}}
 const old=new Map((previous.items||[]).map(i=>[i.id,i])), all=new Map(old);
 const fresh=[];
 for(const i of found){if(Date.parse(i.date)<now-14*864e5||all.has(i.id))continue;all.set(i.id,i);fresh.push(i)}
 const items=[...all.values()].filter(i=>Date.parse(i.date)>now-30*864e5).sort((a,b)=>b.date.localeCompare(a.date)).slice(0,200);
 return {data:{generated:new Date(now).toISOString(),sources,items},fresh:previous.generated?fresh:[]}; // 1re collecte : pas d'alerte
}
if(import.meta.url===`file://${process.argv[1]}`){
 const file='site/data/live.json';
 const previous=JSON.parse(fs.readFileSync(file,'utf8'));
 const {data,fresh}=await collect(previous);
 if(!data.sources.some(s=>s.ok)){console.error('Aucune source joignable',data.sources);process.exit(0)}
 for(const i of data.items.filter(i=>!i.image).slice(0,25))i.image=await ogImage(i.src[0].u);
 fs.writeFileSync(file,JSON.stringify(data));
 fs.writeFileSync(process.env.FRESH_FILE||'/tmp/fresh.json',JSON.stringify(fresh));
 console.log(`${data.items.length} articles, ${fresh.length} nouveaux`);console.table(data.sources);
}
