import test from 'node:test';import assert from 'node:assert';import crypto from 'node:crypto';import webpush from 'web-push';
const b=x=>Buffer.from(x).toString('base64url');
test('les clés créées comme dans l’appli signent et chiffrent une notification',async()=>{
 const k=await crypto.webcrypto.subtle.generateKey({name:'ECDSA',namedCurve:'P-256'},true,['sign','verify']);
 const raw=await crypto.webcrypto.subtle.exportKey('raw',k.publicKey), jwk=await crypto.webcrypto.subtle.exportKey('jwk',k.privateKey);
 const ua=crypto.createECDH('prime256v1');ua.generateKeys();
 const d=webpush.generateRequestDetails({endpoint:'https://web.push.apple.com/test',keys:{p256dh:b(ua.getPublicKey()),auth:b(crypto.randomBytes(16))}},'{"title":"x"}',
  {vapidDetails:{subject:'https://example.github.io/gta/',publicKey:b(raw),privateKey:jwk.d}});
 assert.match(d.headers.Authorization,/^vapid t=/);assert.ok(d.body.length>0);});
