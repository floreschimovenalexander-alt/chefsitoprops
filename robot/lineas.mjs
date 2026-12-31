// Todas las líneas de la noche: manual/todo-AAAA-MM-DD.json (lo que abrió la casa) -> datos/todo-AAAA-MM-DD.json (con nuestro % y qué salió).
// Se puede correr suelto para rehacer un día pasado: node robot/lineas.mjs 2026-12-29
import fs from 'node:fs';import path from 'node:path';import {fileURLToPath} from 'node:url';import './nucleo.js';
const MC=globalThis.MC,F=MC.F,nz=MC.nz;
const AB={Hawks:'ATL',Celtics:'BOS',Nets:'BKN',Hornets:'CHA',Bulls:'CHI',Cavaliers:'CLE',Mavericks:'DAL',Nuggets:'DEN',Pistons:'DET',Warriors:'GSW',Rockets:'HOU',Pacers:'IND',Clippers:'LAC',Lakers:'LAL',Grizzlies:'MEM',Heat:'MIA',Bucks:'MIL',Timberwolves:'MIN',Pelicans:'NOP',Knicks:'NYK',Thunder:'OKC',Magic:'ORL','76ers':'PHI',Suns:'PHX',Blazers:'POR',Kings:'SAC',Spurs:'SAS',Raptors:'TOR',Jazz:'UTA',Wizards:'WAS'};
export const eqN=n=>AB[(n||'').trim().split(' ').at(-1)];
// "Local - Visita" -> VIS@LOC
export const clave=n=>{const [h,a]=n.split(' - ').map(eqN);return a+'@'+h};
// lo que usa el robot para elegir: escalones, Más o Menos y primer escalón de puntos de cada equipo
export const abre=T=>{const l={},mm={},e={};for(const [n,g] of Object.entries(T.g)){for(const [p,q] of Object.entries(g.j||{})){for(const k in q.l||{}){const v=q.l[k].filter(x=>x[1]<=2.3);if(v.length)(l[p]??={})[k]=v}for(const k in q.mm||{})if(q.mm[k][1]&&q.mm[k][2]&&(F[k]||MC.X[k]))(mm[p]??={})[k]=q.mm[k]}
for(const s of n.split(' - ')){const v=(g.e?.['Total de Puntos '+s]||[]).filter(x=>x[0].startsWith('Más de ')).map(x=>[parseFloat(x[0].slice(7)),x[1]]).sort((a,b)=>a[0]-b[0])[0];if(v)e[eqN(s)]=v}}return {l,mm,e}};
// con el porcentaje de cada línea (casa 80, nosotros 20). X = proyección de cada jugador por nombre; mv = cuánto movería la casa esa línea si cambió el quinteto después de leerla
export const sale=(T,ix,X,mv=()=>0)=>{const o={f:T.f,h:T.h,g:{}},pc=p=>Math.max(1,Math.min(98,Math.round(100*p)));for(const [n,g] of Object.entries(T.g)){const G=clave(n),j=[];for(const [p,q] of Object.entries(g.j||{})){const x=X[nz(p)],v=Object.values(ix.P).find(z=>nz(z.n)==nz(p)),t=x?.t||v?.t||'',mm={},l={};
for(const [k,[y1,a,b]] of Object.entries(q.mm||{})){const y0=k=='DD'||k=='TD'?.5:y1,y=Math.ceil(y0),ex=F[k]?0:1,pro=x&&(F[k]||MC.X[k])?MC.pr(ix,x,k,y):null;if(!a||!b){mm[k]=[y0,a,b];continue}const dm=mv(p,k,y),h1=MC.corre(MC.casa(a,b,1,ex),dm),h2=MC.corre(MC.casa(b,a,-1,ex),-dm),p1=pro==null?h1:MC.unx(x,k,pro,h1),p2=pro==null?h2:MC.unx(x,k,1-pro,h2,-1);mm[k]=[y0,a,b,pc(p1/(p1+p2))]}
for(const [k,L] of Object.entries(q.l||{}))l[k]=L.map(([y,c])=>{const h=MC.corre(MC.casa(c),mv(p,k,y)),pro=x&&(F[k]||MC.X[k])?MC.pr(ix,x,k,y):null;return [y,c,pc(pro==null?h:MC.unx(x,k,pro,h))]});
j.push([p,t,x?.isT?1:0,mm,l])}
o.g[G]={j,...(g.e?{e:g.e,h:g.h,o:g.o}:{})}}return o};
// ---- qué salió
const val=r=>{const q={P:r[3],R:r[4],A:r[5],t:r[6]};for(const k in MC.X)q[k]=MC.X[k](r);q.P1=r[14];q.PRA=q.P+q.R+q.A;q.RA=q.R+q.A;q.PR=q.P+q.R;q.PA=q.P+q.A;q.PB=q.P+q.bl;q.PRB=q.P+q.R+q.bl;const n=[q.P,q.R,q.A,q.s,q.bl].filter(v=>v>=10).length;q.DD=n>1?1:0;q.TD=n>2?1:0;return q};
const PE={'1er Periodo':[0,1],'2do Periodo':[1,2],'3er Periodo':[2,3],'4to Periodo':[3,4],'Primer Tiempo':[0,2],'Segundo Tiempo':[2,4]};
const MAX={'Más puntos en el partido':'P','Más rebotes en el partido':'R','Más asistencias en un partido':'A','Más tiros de 3 puntos anotados':'t','Más pérdidas pérdidas de balón en el partido':'to','Mejor anotador de Tiros de Dos Puntos en un partido':'d','Mejor anotador de Tiros Libres en un partido':'tl','Mejor en número de Robos en un partido':'s','Mejor en número de Bloqueos en un partido':'bl'};
const enR=(s,v)=>{let m;if(m=/(\d+)\s*-\s*(\d+)/.exec(s))return v>=+m[1]&&v<=+m[2];if(m=/(\d+)\+/.exec(s))return v>=+m[1];if(m=/[<≤]\s*(\d+)/.exec(s))return v<+m[1];return null};
// 1 salió, 0 no, null no se puede saber con los datos que hay
const linea=(T,s,g,V)=>{const pr=/^(1er Periodo|2do Periodo|3er Periodo|4to Periodo|Primer Tiempo|Segundo Tiempo) - /.exec(T),pe=pr&&PE[pr[1]],u=pr?T.slice(pr[0].length):T,OT=g.q[0].length>4;if(pe&&pe[1]==4&&OT)return null;const S=i=>pe?g.q[i].slice(...pe).reduce((a,b)=>a+b,0):g.f[i],H=S(0),A=S(1),RH=g.q[0].slice(0,4).reduce((a,b)=>a+b,0),RA=g.q[1].slice(0,4).reduce((a,b)=>a+b,0),lado=n=>{const e=eqN(n);return e==g.h?0:e==g.a?1:null},dif=i=>i?A-H:H-A,suma=(k,i)=>[0,1].filter(z=>i==null||z==i).reduce((a,z)=>a+g.J[z?'a':'h'].reduce((b,r)=>b+val(r)[k],0),0);
const mas=v=>{const m=/^(Más de|Menos(?: de)?) ([\d.]+)$/.exec(s);return m?+(m[1][1]=='á'?v>+m[2]:v<+m[2]):null};let m;
if(/Impar\/Par$/.test(u)){const e=/^Total de Puntos (.+?) - Impar/.exec(u),v=e?S(lado(e[1])):H+A;return +(s=='Impar'?v%2==1:v%2==0)}
if(u=='Hándicap'){m=/^(.+) ([+-][\d.]+)$/.exec(s);return m?+(dif(lado(m[1]))+ +m[2]>0):null}
if(u=='Total de Puntos')return mas(H+A);if(m=/^Total de Puntos (.+)$/.exec(u))return lado(m[1])==null?null:mas(S(lado(m[1])));
if(u=='Total de Tiros de tres puntos anotados')return mas(suma('t'));if(m=/^Tiros de tres puntos anotados - (.+)$/.exec(u))return mas(suma('t',lado(m[1])));
if(/^Total de Lanzamientos libres anotados en/.test(u))return mas(suma('tl'));if(m=/^Total de Lanzamientos libres anotados por el Equipo - (.+)$/.exec(u))return mas(suma('tl',lado(m[1])));
if(u=='Total de Tiros de 2 puntos anotados')return mas(suma('d'));if(m=/^Total de Tiros de 2 puntos anotados por el equipo - (.+)$/.exec(u))return mas(suma('d',lado(m[1])));
if(u=='Ganador')return H==A?null:+(dif(lado(s))>0);if(/^Resultado/.test(u)){const [x,y]=pe?[H,A]:[RH,RA];return s=='Empate'?+(x==y):+((lado(s)?y-x:x-y)>0)}
if(T=='Primer Tiempo/Tiempo Completo'){const h=g.q[0][0]+g.q[0][1]-g.q[1][0]-g.q[1][1],f=RH-RA,q=n=>n=='Empate'?0:lado(n)?-1:1,[a,b]=s.split('/');return +(Math.sign(h)==q(a)&&Math.sign(f)==q(b))}
if(u=='Ganador del partido y Más/Menos'){m=/^(.+) y (Más de|Menos) ([\d.]+)$/.exec(s);return m?+(dif(lado(m[1]))>0&&(m[2]=='Más de'?H+A>+m[3]:H+A<+m[3])):null}
if(u=='El partido irá a Tiempo Suplementario')return +(s=='Sí'==OT);
if(/^Margen del Triunfo/.test(u)){if(m=/^Ningún Equipo Gana por (\d+)\+$/.exec(s))return +(Math.abs(H-A)<+m[1]);if(m=/^(.+) Gana por (.+)$/.exec(s)){const r=enR(m[2],dif(lado(m[1])));return r==null?null:+r}const r=enR(s,Math.abs(H-A));return r==null?null:+r}
if(/^Rango total de puntos/.test(u)){const r=enR(s,H+A);return r==null?null:+r}
if(MAX[u]){const k=MAX[u],x=Object.entries(V).find(([n])=>nz(n)==nz(s))?.[1],t=Math.max(...Object.values(V).map(z=>z[k]));return x?+(x[k]==t):null}
const QH=g.q[0].slice(0,4),QA=g.q[1].slice(0,4),g4=QH.map((x,i)=>Math.sign(x-QA[i])),mi=[[QH[0]+QH[1],QA[0]+QA[1]],[QH[2]+QH[3],QA[2]+QA[3]]].map(x=>Math.sign(x[0]-x[1])),tod=a=>a.every(x=>x==1)?0:a.every(x=>x==-1)?1:2;
if(u=='Gana todos los Cuartos'||u=='Ganar ambas mitades'){const r=tod(u[0]=='G'&&/Cuartos/.test(u)?g4:mi);return +(s=='Ninguno'?r==2:lado(s)==r)}
const may=(a,b)=>s=='Empate'?+(a==b):+((lado(s)?b-a:a-b)>0);if(u=='Equipo con la Mayor Puntuación en un Cuarto')return may(Math.max(...QH),Math.max(...QA));if(u=='Tiempo - Equipo con mayor puntuación')return may(Math.max(QH[0]+QH[1],QH[2]+QH[3]),Math.max(QA[0]+QA[1],QA[2]+QA[3]));
if(u=='Cuarto con mayor puntuación'){const t=QH.map((x,i)=>x+QA[i]),i=['1er Periodo','2do Periodo','3er Periodo','4to Periodo'].indexOf(s);return i<0?null:+(t[i]==Math.max(...t))}
if(u=='Medio tiempo con más puntos anotados'){const a=QH[0]+QH[1]+QA[0]+QA[1],b=QH[2]+QH[3]+QA[2]+QA[3];return s=='Empate'?+(a==b):+(s=='Primer Tiempo'?a>b:b>a)}
if(u=='Equipo con más triples anotados')return may(suma('t',0),suma('t',1));if(u=='Equipo con más Tiros Libres Anotados')return may(suma('tl',0),suma('tl',1));if(u=='Equipo con más Tiros de Dos Puntos Anotados')return may(suma('d',0),suma('d',1));return null};
const H2={'Total de Puntos':'P','Total de rebotes':'R','Asistencias totales':'A','Total de Tiros de tres puntos anotados':'t','Robos totales':'s','Total de bloqueos':'bl','Total de pérdidas de balón':'to'};
// D = datos/todo del día; todos = partidos terminados de ese día
export const califica=(D,todos)=>{let falta=0;for(const [G,x] of Object.entries(D.g)){if(x.fin)continue;const [a,h]=G.split('@'),g=todos.find(z=>z.h==h&&z.a==a);if(!g){falta++;continue}const V={};for(const r of [...g.J.h,...g.J.a])if(r[2]>0)V[g.N[r[0]][0]]=val(r);const de=n=>Object.entries(V).find(([m])=>nz(m)==nz(n))?.[1];
for(const p of x.j){const v=de(p[0]);if(v){const ks=new Set([...Object.keys(p[3]),...Object.keys(p[4])]);p[5]=Object.fromEntries([...ks].map(k=>[k,v[k]]))}}
for(const [t,L] of [...Object.entries(x.e||{}),...Object.entries(x.o||{})])for(const s of L){const r=linea(t,s[0],g,V);if(r!=null&&!Number.isNaN(r))s[2]=r}
for(const [t,L] of Object.entries(x.h||{})){const [ti,ns]=t.split(' H2H '),k=H2[ti.trim()],[n1,n2]=[L[0]?.[0],L.at(-1)?.[0]],u=k&&de(n1),w=k&&de(n2);if(!u||!w)continue;const q=Math.sign(u[k]-w[k]);L.forEach((s,i)=>s[2]=+(s[0]=='Empate'?q==0:i==0?q>0:q<0))}
x.m=[g.f[1],g.f[0]];x.fin=1}if(!falta)D.cerrado=1;return D};
export const cuenta=D=>{let n=0,ok=0;const z=(s)=>{if(s===1||s===0){n++;ok+=s}};let t=0;for(const x of Object.values(D.g)){for(const p of x.j){for(const [k,[l,a,b]] of Object.entries(p[3])){t+=(a?1:0)+(b?1:0);const v=p[5]?.[k];if(v!=null&&a&&b){z(v>l?1:0);z(v>l?0:1)}}for(const [k,L] of Object.entries(p[4]))for(const [y] of L){t++;const v=p[5]?.[k];if(v!=null)z(v>=y?1:0)}}for(const c of ['e','h','o'])for(const L of Object.values(x[c]||{}))for(const s of L){t++;z(s[2])}}return {t,n,ok}};
// resumen de una noche: por tramo de cuota y por mercado [cuántas, cuántas salieron, cuánto volvió por cada S/1 puesto en todas]
export const TRAMO=[1,1.2,1.4,1.6,1.8,2.1,2.6,3.5,5,8,1e9];
export const resume=D=>{const b=TRAMO.slice(1).map(()=>[0,0,0]),m={};const z=(c,r,k)=>{if(r!==0&&r!==1||!c)return;const i=TRAMO.findIndex((t,i)=>c>=t&&c<TRAMO[i+1]);for(const q of [b[i],...(k&&c>=1.5&&c<5?[m[k]??=[0,0,0]]:[])]){q[0]++;q[1]+=r;q[2]=+(q[2]+r*c).toFixed(2)}};
for(const x of Object.values(D.g)){for(const p of x.j){const v=p[5];if(!v)continue;for(const k in p[3]){const [l,a,c]=p[3][k];if(a&&c&&v[k]!=null){z(a,+(v[k]>l),k+'+');z(c,+(v[k]<l),k+'-')}}for(const k in p[4])for(const [y,c] of p[4][k])if(v[k]!=null)z(c,+(v[k]>=y),k+'+')}for(const c of ['e','h','o'])for(const L of Object.values(x[c]||{}))for(const s of L)z(s[1],s[2],{e:'equipo',h:'duelos',o:'especiales'}[c])}return {b,m}};
if(process.argv[1]&&fileURLToPath(import.meta.url)==path.resolve(process.argv[1])){const R=path.resolve(path.dirname(process.argv[1]),'..'),GP=path.join(R,'robot/partidos'),lee=f=>JSON.parse(fs.readFileSync(f));MC.PO=lee(path.join(R,'robot/potencial.json'));for(const d of process.argv.slice(2)){const T=lee(path.join(R,'manual/todo-'+d+'.json')),ix=MC.ix(fs.readdirSync(GP).filter(f=>f<d).flatMap(f=>lee(path.join(GP,f)).p)),D=lee(path.join(GP,d+'.json')).p,X={};for(const g of D){const jug=new Map([...g.J.h,...g.J.a].map(r=>[r[0],r])),fuera=Object.values(ix.P).filter(v=>(v.t==g.h||v.t==g.a)&&!jug.has(v.id)&&ix.T[v.t].length-1-v.g.at(-1).i<12).map(v=>v.id);for(const x of MC.regreso(ix,MC.proy(ix,g.h,g.a,fuera,[...jug.values()].filter(r=>r[1]).map(r=>r[0]),Date.parse(g.d)/1e3),[g.h,g.a].flatMap(t=>MC.vuelven(ix,t,fuera,jug))))X[nz(x.n)]=x}const o=califica(sale(T,ix,X),D);fs.writeFileSync(path.join(R,'datos/todo-'+d+'.json'),JSON.stringify(o));console.log(d,JSON.stringify(cuenta(o)),o.cerrado?'cerrado':'')}}
