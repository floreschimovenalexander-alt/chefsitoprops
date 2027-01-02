const $=i=>document.getElementById(i),esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const nz=s=>String(s).normalize('NFD').replace(/[.\u0300-\u036f]/g,'').toLowerCase().replace(/ (jr|iii|ii|iv)$/,'').trim();
const EMB=JSON.parse($('emb').textContent),PUB=document.documentElement.hasAttribute('data-app');
const LS={g(k,d){try{return JSON.parse(localStorage.getItem('mc.'+k))??d}catch(e){return d}},s(k,v){try{localStorage.setItem('mc.'+k,JSON.stringify(v))}catch(e){}}};
const COL={ATL:'c8102e fdb927',BOS:'007a33 ba9653',BKN:'222 fff',CHA:'1d1160 00a7b5',CHI:'ce1141 111',CLE:'860038 fdbb30',DAL:'00538c b8c4ca',DEN:'0e2240 fec524',DET:'c8102e 1d42ba',GSW:'1d428a ffc72c',HOU:'ce1141 c4ced4',IND:'002d62 fdbb30',LAC:'c8102e 1d428a',LAL:'552583 fdb927',MEM:'5d76a9 f5b112',MIA:'98002e f9a01b',MIL:'00471b eee1c6',MIN:'0c2340 78be20',NOP:'0c2340 c8a96a',NYK:'006bb6 f58426',OKC:'007ac1 ef3b24',ORL:'0077c0 c4ced4',PHI:'006bb6 ed174c',PHX:'1d1160 e56020',POR:'b3111b fff',SAC:'5a2d81 9aa3a9',SAS:'222 c4ced4',TOR:'b0102f fff',UTA:'002b5c f9a01b',WAS:'002b5c e31837'};
const EQ={WSH:'WAS',NY:'NYK',SA:'SAS',GS:'GSW',NO:'NOP',UTAH:'UTA',PHO:'PHX'},eq=a=>EQ[a]||a;
const NM={P:['puntos','punto'],R:['rebotes','rebote'],A:['asistencias','asistencia'],t:['triples','triple'],RA:['reb + ast'],PRA:['pts + reb + ast'],PR:['pts + reb'],PA:['pts + ast'],s:['robos','robo'],bl:['tapones','tapón'],to:['pérdidas','pérdida'],pf:['faltas','falta'],fga:['tiros intentados','tiro intentado'],tl:['libres anotados','libre anotado'],fta:['libres intentados','libre intentado'],t3a:['triples intentados','triple intentado'],t2a:['dobles intentados','doble intentado'],d:['canastas de 2','canasta de 2'],fg:['canastas','canasta'],sb:['robos + tapones'],P1:['pts 1.er cuarto','pt 1.er cuarto'],PH:['pts 1.ª mitad','pt 1.ª mitad']};
const MT=[['P','Puntos'],['R','Rebotes'],['A','Asist'],['t','Triples'],['RA','R + A'],['PRA','P + R + A'],['s','Robos'],['bl','Tapones'],['P1','1.er cuarto'],['PH','1.ª mitad']],K6=['P','R','A','t','RA','PRA'];
// cuota aproximada: ajustada con 186 cuotas reales; error normal de 6%
const cuo=p=>p?Math.max(1.02,1.108*(p/100)**-.602).toFixed(2):'';
const V={P:g=>g.P,R:g=>g.R,A:g=>g.A,t:g=>g.t,RA:g=>g.R+g.A,PRA:g=>g.P+g.R+g.A,PR:g=>g.P+g.R,PA:g=>g.P+g.A,s:g=>g.s,bl:g=>g.bl,to:g=>g.to,pf:g=>g.pf,fga:g=>g.fga,tl:g=>g.tl,fta:g=>g.fta,t3a:g=>g.t3a,t2a:g=>g.fga-g.t3a,fg:g=>g.fg,d:g=>g.fg-g.t,sb:g=>g.s+g.bl,P1:g=>g.P1,PH:g=>g.PH,DD:g=>[g.P,g.R,g.A].filter(x=>x>=10).length>1?1:0};
const lin=(k,l)=>k=='WIN'?'gana':k=='DD'?'doble-doble':k=='TP'?'más de '+l+' puntos':`${l}+ ${l==1&&NM[k][1]||NM[k][0]}`;
const raro=p=>p.u&&!p.mm||p.n.includes('>')||!(NM[p.k]||['TP','WIN','DD'].includes(p.k)),lp=p=>raro(p)?p.q:p.mm?`${p.u?'menos':'más'} de ${p.l-.5} ${NM[p.k][0]}`:lin(p.k,p.l);
// ¿ese número cumple el pick? mm = línea de Más o Menos, u = es un Menos
const cum=(p,v)=>p.k=='TP'?v>p.l:p.u?v<p.l:v>=p.l;
const PS={G:'los bases y escoltas',F:'los aleros',C:'los pívots'};
const pct=(a,b)=>b?Math.round(100*a/b):null;
const hoyL=()=>{const n=new Date();return n.getFullYear()+'-'+String(n.getMonth()+1).padStart(2,'0')+'-'+String(n.getDate()).padStart(2,'0')};
let IX={dias:[]},DIA={partidos:[],picks:[]},JUG=null,VIVO={g:{},v:{}},BOX={},MAR={},MIOS=[],db=null,subs=[],F0='',BAJ=null,BT=0,BH='',ALI={},AT=0,TAB='picks',SEL=null,MK='*',XG='',XK='P',XQ='';

// ================= datos de ESPN (se leen en el momento)
const A1='https://site.api.espn.com/apis/site/v2/sports/basketball/nba/',A2='https://site.web.api.espn.com/apis/common/v3/sports/basketball/nba/';
// ESPN deja usar respuestas viejas hasta dos horas: lo que cambia en la noche se pide siempre nuevo
const lee=async(u,viva)=>{const r=await fetch(u,{credentials:'omit',...(viva?{cache:'no-store'}:{})});if(!r.ok)throw Error(r.status);return r.json()};
const ESP={eq:{},pl:{},lg:{}};
ESP.tabla=f=>lee(A1+'scoreboard?dates='+f.replace(/-/g,''),1).then(s=>(s.events||[]).map(e=>{const c=e.competitions[0],q=h=>c.competitors.find(x=>x.homeAway==h),L=q('home'),Vi=q('away');for(const x of [L,Vi])ESP.eq[eq(x.team.abbreviation)]=x.team.id;const st={pre:'pre',in:'vivo',post:'fin'}[e.status.type.state];const pe=e.status.period;return {id:e.id,el:st=='vivo'?VI.min(pe,+e.status.clock||0):null,ini:new Date(e.date),g:eq(Vi.team.abbreviation)+'@'+eq(L.team.abbreviation),mv:+Vi.score,ml:+L.score,st,t:st!='vivo'?'':/halftime/i.test(e.status.type.name)?'descanso':(pe>4?'prórroga':pe+(pe%2?'.er':'.º')+' cuarto')+', quedan '+e.status.displayClock}}));
ESP.plantel=t=>ESP.pl[t]??=(async()=>{if(!ESP.eq[t])await ESP.tabla(F0);if(!ESP.eq[t])throw Error('equipo');const r=await lee(A1+'teams/'+ESP.eq[t]+'/roster');return r.athletes.map(a=>({id:a.id,n:a.displayName,pos:(a.position?.abbreviation||'F').slice(-1),t,baja:(a.injuries?.[0]?.status||'').replace(/^Suspen.*$/i,'Out')})).map((x,i)=>{if(r.athletes[i].jersey)DOR[nz(x.n)]=r.athletes[i].jersey;if(x.id){IDJ[t+'|'+nz(x.n)]=x.id;IDJ[nz(x.n)]=x.id}return x})})().catch(e=>{delete ESP.pl[t];throw e});
ESP.log=(id,te='')=>ESP.lg[id+te]??=(async()=>{const c=LS.g('lg.'+F0+'.'+id+te,null);if(c)return c.map(x=>({e:x[0],d:x[1],o:x[2],h:x[3],T:x[4],m:x[5],P:x[6],R:x[7],A:x[8],t:x[9],s:x[10],bl:x[11],w:x[12],b:x[13]}));const j=await lee(A2+'athletes/'+id+'/gamelog'+(te?'?season='+te:'')),i=n=>j.names.findIndex(x=>x.startsWith(n)),im=i('minutes'),is=i('steals'),ib=i('blocks'),ip=i('points'),ir=i('totalRebounds'),ia=i('assists'),it=i('threePointFieldGoalsMade');const o=[];for(const s of j.seasonTypes||[]){if(/preseason/i.test(s.displayName))continue;for(const c of s.categories||[])if(c.type=='event')for(const x of c.events){const e=j.events[x.eventId],m=parseInt(x.stats[im])||0;if(!e||!m||e.leagueAbbreviation&&e.leagueAbbreviation!='NBA')continue;o.push({e:x.eventId,d:e.gameDate.slice(0,10),o:eq(e.opponent.abbreviation),h:e.atVs=='@'?0:1,T:eq(e.team?.abbreviation||''),m,P:+x.stats[ip],R:+x.stats[ir],A:+x.stats[ia],t:parseInt(x.stats[it]),s:+x.stats[is],bl:+x.stats[ib],w:(e.homeTeamScore-e.awayTeamScore)*(e.atVs=='@'?-1:1)})}}o.sort((a,b)=>a.d<b.d?-1:a.d>b.d?1:a.e-b.e);o.forEach((g,i)=>g.b=i&&(Date.parse(g.d)-Date.parse(o[i-1].d))/864e5<=1?1:0);LS.s('lg.'+F0+'.'+id+te,o.map(g=>[g.e,g.d,g.o,g.h,g.T,g.m,g.P,g.R,g.A,g.t,g.s,g.bl,g.w,g.b]));return o})().catch(e=>{delete ESP.lg[id+te];throw e});
// bajas del momento: {equipo:{jugador:[nombre, 1 fuera / 0 en duda]}}
ESP.bajas=()=>lee(A1+'injuries',1).then(j=>{const o={};for(const t of j.injuries||[])for(const x of t.injuries||[]){const a=x.athlete?.team?.abbreviation;if(a)(o[eq(a)]??={})[nz(x.athlete.displayName)]=[x.athlete.displayName,/^(Out|Suspen)/i.test(x.status)?1:0,Date.parse(x.date)||0]}return o});
const hallar=(l,n)=>{const k=nz(n),x=l.find(a=>nz(a.n)==k);if(x)return x;const [ap,...r]=k.split(' ').reverse();return l.find(a=>{const q=nz(a.n).split(' ');return q.at(-1)==ap&&q[0][0]==k[0]})};
// archivo del equipo que deja listo el robot; si no está, se lee ESPN jugador por jugador
let LIGA=null;const EQF={};const anio=()=>{const [y,m]=F0.split('-').map(Number);return m>=8?y:y-1};
const archivo=t=>EQF[t]??=(LIGA?trae('eq/'+t):Promise.resolve(null)).then(d=>d?.j?(d.j.forEach(p=>{p.t=t;p.baja=p.b;if(p.id){IDJ[t+'|'+nz(p.n)]=p.id;IDJ[nz(p.n)]=p.id}if(d.f!=F0)p.hoy=null;p.log=p.g.map(x=>{const mm=Math.floor(x[1]/100),dd=x[1]%100;return {e:x[0],d:(mm>=8?anio():anio()+1)+'-'+String(mm).padStart(2,'0')+'-'+String(dd).padStart(2,'0'),o:x[2],h:x[3],w:x[4],b:x[5],st:x[6],m:x[7],P:x[8],R:x[9],A:x[10],t:x[11],s:x[12],bl:x[13],to:x[14],P1:x[15],R1:x[16],A1:x[17],PH:x[18],T:x[19]||t}}).filter(g=>g.d<F0)}),d.j):null);
const jugs=async(t,uno)=>{const f=await archivo(t);if(f)return f;if(!RED)throw Error('red');const pl=await ESP.plantel(t);const q=uno?[hallar(pl,uno)].filter(Boolean):pl;await cola(q.filter(a=>!a.log),async a=>{a.log=(await ESP.log(a.id)).filter(g=>g.d<F0)});return pl.filter(a=>a.log)};
const media=(l,f)=>l.length?l.reduce((s,z)=>s+f(z),0)/l.length:0;
const cola=async(a,f,n=6)=>{let i=0;await Promise.all(Array.from({length:n},async()=>{while(i<a.length){const x=a[i++];try{await f(x)}catch(e){}}}))};
const linDe=(g,k,q=.7)=>{let L=0;const m=Math.max(...g.map(V[k]),0);for(let y=1;y<=m;y++)if(g.filter(z=>V[k](z)>=y).length/g.length>=q)L=y;return L};

// ================= valor y estado de cada pick
const juego=g=>DIA.partidos.find(x=>x.g==g)||{};
const gst=g=>({...juego(g),...(VIVO.g?.[g]||{})});
const valor=p=>VIVO.v&&p.id in VIVO.v?VIVO.v[p.id]:p.v??(p.li=='x'&&BOX[p.g]?deBox(p):undefined);
// lo que subió en la última lectura: {id:[cuánto, hasta cuándo se resalta]}
let SUBE={},CADA=30,FK='';
const estado=p=>{const m=MAR[p.id]?.m;if(m)return m;if(p.ok!=null)return p.ok?'ok':'no';const g=gst(p.g),v=valor(p),fin=g.st=='fin';if(v==null)return 'pend';if(Array.isArray(v))return fin?(v[0]>v[1]?'ok':'no'):'vivo';if(p.k=='WIN')return fin?(v>0?'ok':'no'):g.st=='vivo'?'vivo':'pend';const c=p.k=='TP'?v>p.l:v>=p.l;if(p.u)return fin?(v<p.l?'ok':'no'):c?'no':'vivo';return c?'ok':fin?'no':g.st=='vivo'?'vivo':'pend'};
const vtxt=p=>{const v=valor(p),e=estado(p),c=gst(p.g).st=='fin'||p.ok!=null;if(v==null)return e=='ok'?'Cumplió':e=='no'?'Falló':'';if(Array.isArray(v))return v[0]+' contra '+v[1];if(p.k=='WIN')return v>0?(c?'Ganó por ':'Gana por ')+v:v<0?(c?'Perdió por ':'Pierde por ')+-v:'Empatados';if(p.k=='DD')return v?'Lo logró':c?'No llegó':'Todavía no';if(p.u&&p.mm)return c||e=='no'?'Hizo '+v:`Lleva ${v}, máximo ${p.l-1}`;return e=='ok'?(p.k=='TP'&&!c?'Lleva ':'Hizo ')+v:c?'Hizo '+v:'Lleva '+v+' de '+Math.ceil(p.l)};
// quinteto de un equipo: el que ya jugó, el confirmado o el esperado
const quint=(g,t)=>{const b=Object.values(BOX[g.g]?.[t]||{}).filter(x=>x.st).map(x=>x.n),c=b.length==5?b:ALI[g.g]?.[t];return c?{n:c,ok:1}:{n:g.q?.[t]||[],ok:g.qc?.includes(t)?1:0}};
// titulares que ESPN marca antes del salto
ESP.titulares=async(x,t,g)=>{const j=await lee('https://sports.core.api.espn.com/v2/sports/basketball/leagues/nba/events/'+x.id+'/competitions/'+x.id+'/competitors/'+ESP.eq[t]+'/roster',1),e=(j.entries||[]).filter(e=>e.starter);return e.length==5?e.map(e=>g.pl?.[t]?.find(p=>p[0]==e.playerId)?.[1]||(g.q?.[t]||[]).find(n=>nz(n).endsWith(nz(e.displayName||'?')))||e.displayName||'?'):null};
// g.si: los que juegan según su noticia aunque ESPN los marque fuera; si ESPN cambia después, manda ESPN
const bajasDe=(g,t)=>BAJ&&F0==hoyL()?Object.values(BAJ[t]||{}).filter(x=>!(g.si?.[nz(x[0])]>=(x[2]||0))):g.b?.[t]||[];
const bajaDe=p=>{if(p.ok!=null||p.k=='TP'||p.k=='WIN'||p.n.includes('>')||valor(p)!=null)return '';const g=juego(p.g),b=bajasDe(g,eqDe(p)).find(x=>nz(x[0])==nz(p.n));if(b?.[1])return 'out';const q=quint(g,eqDe(p));return q.ok&&q.n.length==5&&!q.n.some(n=>nz(n)==nz(p.n))?'banca':b?'duda':''};
// titulares esperados que cayeron después del último cálculo
const caidos=g=>!BAJ||F0!=hoyL()||gst(g.g).st=='fin'?[]:[g.v,g.l].flatMap(t=>bajasDe(g,t).filter(x=>x[1]&&!(g.b?.[t]||[]).some(y=>y[1]&&nz(y[0])==nz(x[0]))&&(g.q?.[t]||[]).some(n=>nz(n)==nz(x[0]))).map(x=>x[0]));
const ultima=g=>{const c=caidos(g);return c.length?`De última hora: ${c.length>1?c.slice(0,-1).join(', ')+' y '+c.at(-1)+' no juegan':c[0]+' no juega'}. Los porcentajes de este partido pueden cambiar.`:''};
const todos=()=>[...DIA.picks,...MIOS];
const manual=()=>DIA.picks.some(p=>p.li=='final');
const enLista=()=>todos().filter(p=>p.li=='mio'||(manual()?['final','criterio',undefined].includes(p.li):p.li=='auto'));
const riv=p=>{const [v,l]=p.g.split('@'),t=eqDe(p);return t==v?l:v},eqDe=p=>{const [v,l]=p.g.split('@');return p.t=='v'?v:p.t=='l'?l:p.t||v},enCasa=p=>eqDe(p)==p.g.split('@')[1];
