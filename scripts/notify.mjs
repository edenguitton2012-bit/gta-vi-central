// Envoie les notifications Web Push (secret PUSH_CONFIG copié depuis l'application)
import webpush from 'web-push';
import fs from 'node:fs';
export function messages(fresh,test){
 if(test)return [{title:'GTA VI CENTRAL',body:'Notification de test : tout fonctionne ✅',hash:'#actus'}];
 const gl=fresh.filter(i=>i.glitch), news=fresh.filter(i=>!i.glitch), out=[];
 const msg=(l,label,hash)=>({title:l.length>1?`${l.length} ${label}s GTA 6`:`${label} GTA 6 (${l[0].type})`,body:l[0].title,hash});
 if(gl.length)out.push(msg(gl,'Nouveau signalement glitch','#glitchs'));
 if(news.length)out.push(msg(news,'Nouvelle actu','#actus'));
 if(gl.length>1&&out[0])out[0].title=`${gl.length} nouveaux signalements de glitchs`;
 if(news.length>1)out.at(-1).title=`${news.length} nouvelles actus GTA 6`;
 return out;
}
if(import.meta.url===`file://${process.argv[1]}`){
 if(!process.env.PUSH_CONFIG){console.log('PUSH_CONFIG absent : notifications ignorées');process.exit(0)}
 const cfg=JSON.parse(process.env.PUSH_CONFIG);
 const file=process.env.FRESH_FILE||'/tmp/fresh.json';
 const fresh=fs.existsSync(file)?JSON.parse(fs.readFileSync(file,'utf8')):[];
 webpush.setVapidDetails(process.env.SITE_URL||'https://example.com',cfg.publicKey,cfg.privateKey);
 for(const m of messages(fresh,process.env.TEST_PUSH==='true')){
  try{await webpush.sendNotification(cfg.subscription,JSON.stringify(m),{TTL:86400});console.log('envoyé :',m.title)}
  catch(e){console.error('échec',e.statusCode,e.body||e.message);if([403,404,410].includes(e.statusCode))console.error('Réactive les notifications dans l’appli et remplace le secret PUSH_CONFIG.');process.exitCode=1}
 }
}
