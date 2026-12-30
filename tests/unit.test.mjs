import test from 'node:test';import assert from 'node:assert';import fs from 'node:fs';
import {parseFeed,classify,collect,FEEDS} from '../scripts/update.mjs';
import {messages} from '../scripts/notify.mjs';
const d=new Date().toUTCString();
const rss=`<rss version="2.0" xmlns:media="x"><channel>
<item><title>GTA 6 money glitch found - IGN</title><link>https://news.google.com/a</link><pubDate>${d}</pubDate><source url="https://www.ign.com">IGN</source></item>
<item><title>Grand Theft Auto VI update - Rockstar Games</title><link>https://news.google.com/b</link><pubDate>${d}</pubDate><source url="https://www.rockstargames.com">Rockstar Games</source></item>
<item><title>Unrelated game</title><link>https://x.com/c</link><pubDate>${d}</pubDate></item>
<item><title>GTA 6 bad link</title><link>javascript:alert(1)</link><pubDate>${d}</pubDate></item>
<item><title>GTA 6 photo</title><link>https://x.com/d</link><pubDate>${d}</pubDate><media:content url="https://x.com/i.jpg"/></item></channel></rss>`;
const atom=`<feed><entry><title>Look at this car</title><link href="https://www.reddit.com/r/GTA6/x"/><updated>${new Date().toISOString()}</updated></entry></feed>`;
test('analyse RSS : filtre, classement, image, lien sûr',()=>{
 const l=parseFeed(rss,FEEDS[1]);assert.equal(l.length,3);
 assert.deepEqual(l.map(i=>i.type),['presse','officiel','presse']);
 assert.equal(l[0].title,'GTA 6 money glitch found');assert.ok(l[0].glitch);assert.equal(l[2].image,'https://x.com/i.jpg');});
test('Atom Reddit = communauté, jamais officiel',()=>{const l=parseFeed(atom,FEEDS[3]);assert.equal(l[0].type,'communauté')});
test('leaks et rumeurs prioritaires',()=>{assert.equal(classify('GTA 6 leaked','https://rockstargames.com'),'leak');assert.equal(classify('GTA 6 PC reportedly soon','https://x.com'),'rumeur');assert.equal(classify('a','https://fakerockstargames.com'),'presse')});
test('collecte : dédoublonnage, pas d’alerte la 1re fois, pannes tolérées',async()=>{
 const f=async u=>{if(u.includes('reddit'))throw new Error('HTTP 429');return rss};
 const a=await collect({items:[]},f);assert.equal(a.fresh.length,0);assert.equal(a.data.items.length,3);
 assert.ok(a.data.sources.some(s=>!s.ok));
 const b=await collect(a.data,f);assert.equal(b.fresh.length,0);
 const c=await collect({...a.data,items:a.data.items.slice(1)},f);assert.equal(c.fresh.length,1);});
test('notifications groupées',()=>{assert.equal(messages([],false).length,0);assert.equal(messages([{title:'a',glitch:true,type:'presse'},{title:'b',type:'presse'}]).length,2);assert.equal(messages([],true).length,1)});
test('contenu : sources HTTPS, identifiants uniques, repères liés, cache complet',()=>{
 const C=JSON.parse(fs.readFileSync('site/data/content.json'));
 const all=[...C.news,...C.glitches,...C.places,...C.characters,...C.mysteries];
 assert.equal(new Set(all.map(x=>x.id)).size,all.length);
 for(const x of all){assert.ok(x.src.length,x.id);for(const s of x.src)assert.match(s.u,/^https:\/\//,x.id)}
 for(const g of C.glitches)if(g.place)assert.ok(C.places.some(p=>p.id===g.place),g.place);
 const shell=fs.readFileSync('site/sw.js','utf8').match(/SHELL=\[(.*?)\]/)[1].split(',').map(s=>s.replace(/'/g,''));
 for(const f of shell)assert.ok(f==='./'||fs.existsSync('site/'+f),f);});
