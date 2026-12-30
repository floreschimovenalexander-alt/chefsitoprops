// Mete una lectura nueva en manual/todo-AAAA-MM-DD.json: node robot/junta-lineas.mjs lectura.json 2026-12-30
// Los partidos que ya empezaron se quedan con la última lectura de antes del salto; los demás se cambian enteros.
import fs from 'node:fs';import path from 'node:path';import {fileURLToPath} from 'node:url';
const [,,nu,dia]=process.argv,f=path.join(path.dirname(fileURLToPath(import.meta.url)),'../manual/todo-'+dia+'.json'),N=JSON.parse(fs.readFileSync(nu)),V=fs.existsSync(f)?JSON.parse(fs.readFileSync(f)):{g:{}},ya=process.env.AHORA?Date.parse(process.env.AHORA):Date.now(),n=g=>Object.keys(g?.j||{}).length,o={h:N.h,raro:N.raro,g:{}};
for(const k of new Set([...Object.keys(V.g),...Object.keys(N.g)])){const a=V.g[k],b=N.g[k],em=new Date((a||b).st).getTime()<=ya;// la casa a veces cierra un rato los escalones (N+) de un partido por alguien en duda: se guardan los de la lectura anterior
const es=g=>Object.values(g?.j||{}).reduce((t,x)=>t+Object.keys(x.l||{}).length,0);if(a&&b&&!em&&es(b)<.5*es(a)){for(const p in b.j)if(a.j[p]?.l&&!Object.keys(b.j[p].l||{}).length)b.j[p].l=a.j[p].l;b.le=a.le||a.hl||V.h;console.log(k,'escalones cerrados: se guardan los de las',b.le)}
const q=b&&!em&&(n(b)>=.6*n(a)||!a)?{...b,hl:N.h}:a?{...a,hl:a.hl||V.h}:null;if(q)o.g[k]=q;console.log(k,q==null?'fuera':q.hl==N.h&&b&&!em?'nueva '+N.h:'se queda la de '+q.hl,n(q)+' jugadores')}
fs.writeFileSync(f,JSON.stringify(o));
