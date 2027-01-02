document.addEventListener('click',e=>{const q=s=>e.target.closest(s);let b;
if(ARM&&(b=q('#filas [data-ab]'))&&TAB!='combinadas'){alterna(busca(b.dataset.ab));const y=b.dataset.ab;pintaP();$('filas').querySelector(`[data-ab="${CSS.escape(y)}"]`)?.focus({preventScroll:true});return}
if(b=q('[data-ex]')){const k=b.dataset.ex;EXP[k]=!EXP[k];const h=b.closest('.exp');h.outerHTML=expl(k);document.querySelector(`[data-ex="${k}"]`)?.focus({preventScroll:true});return}
if(b=q('[data-lv]')){const [g,d]=b.dataset.lv.split('|'),s=sitV(g);if(s){LV[g]=(LV[g]??totV(s).mas)+ +d;ficha();$('ficha').querySelector(`[data-lv="${CSS.escape(b.dataset.lv)}"]`)?.focus({preventScroll:true})}return}
if(b=q('[data-vk]')){const [g,k]=b.dataset.vk.split('|');VK[g]=k;ficha();$('ficha').querySelector(`[data-vk="${CSS.escape(b.dataset.vk)}"]`)?.focus({preventScroll:true});return}
if(b=q('[data-cin]')){location.hash='partidos/'+encodeURIComponent(b.dataset.cin);return}
if(q('[data-tod]')){const v=todoA();for(const g of DIA.partidos)PLG[g.g]=v;pintaP();return}
if(b=q('[data-bo2]')){ABR=b.dataset.bo2;pintaP();$('b-'+ABR)?.scrollIntoView({block:'start',behavior:'smooth'});return}
if(b=q('[data-lk]')){LK=b.dataset.lk;lider();$('h-jug').querySelector(`[data-lk="${LK}"]`)?.focus({preventScroll:true});return}
if(b=q('[data-ps]')){const v=b.dataset.ps;if(TAB!=v)location.hash=v;return}
if(b=q('[data-abr]')){ABR=b.dataset.abr;return}
if(b=q('[data-bo]')){ABR=ABR==b.dataset.bo?'':b.dataset.bo;pintaP();$('filas').querySelector(`[data-bo="${b.dataset.bo}"]`)?.focus({preventScroll:true});return}
if(b=q('[data-pl]')){const g=b.dataset.pl;PLG[g]=b.getAttribute('aria-expanded')=='true';pintaP();$('filas').querySelector(`[data-pl="${g}"]`)?.focus({preventScroll:true});return}
if(b=q('[data-lg]')){LG=b.dataset.lg;pintaP();return}
if(b=q('[data-lc]')){LC=b.dataset.lc;LP='';pintaP();return}
if(b=q('[data-lm]')){if(LC=='j')LM=b.dataset.lm;else LP=b.dataset.lm;pintaP();return}
if(b=q('[data-lx]')){if(b.dataset.lx=='ok')LOK=!LOK;else LFX=b.dataset.lx;pintaP();return}
if(b=q('[data-ma]')){MA=b.dataset.ma;pintaP();$('merc').querySelector('.on')?.focus({preventScroll:true});return}
if(b=q('[data-mo]')){MO=b.dataset.mo;pintaP();const o=$('merc').querySelector('.on');o.scrollIntoView({inline:'center',block:'nearest'});o.focus({preventScroll:true});return}
if(q('[data-arm]')){ARM=true;MK='*';if(TAB=='picks')pintaP();else location.hash='picks';scrollTo(0,0);return}
if(q('[data-noarm]')){ARM=false;pintaP();return}
if(q('[data-listo]')){ARM=false;ABR='mia';if(TAB=='combinadas')pintaP();else location.hash='combinadas';setTimeout(()=>$('b-mia')?.scrollIntoView({block:'center'}),60);return}
if(q('[data-vac]')){miaPon([]);ABR='dob';pintaP();return}
if(b=q('[data-qx]')){miaPon(mia().filter(p=>p.id!=b.dataset.qx));pintaP();return}
if(b=q('[data-usa]')){const c=combis().find(c=>c.id==b.dataset.usa);miaPon(c.ps);ABR='mia';pintaP();$('b-mia')?.scrollIntoView({block:'center',behavior:'smooth'});dice('Copiado en El tuyo: quita o añade lo que quieras.');return}
if(b=q('[data-co]')){const i=b.dataset.co;comparteC(i=='mia'?{id:'mia',ps:mia()}:combis().find(c=>c.id==i));return}
if(q('[data-mia]')){const p=busca(SEL),H=hoyDe(FD.me,p.k,p.l);alterna({...p,p:p.p||H.p,cu:p.cu});$('ficha').dib();pintaP();if(enMia(p.id))dice('Añadido a tu parlay.');return}
if(b=q('[data-ab]')){const id=b.dataset.ab;if(SEL!=id)FI={v:FI.v};if(SEL==id&&innerWidth>=1040)return;location.hash=TAB+'/'+encodeURIComponent(id);return}
if(q('[data-ci]')){history.length>1&&FI.h?history.back():location.hash=TAB;return}
if(b=q('[data-al]')){ALG=b.dataset.al;alineas();$('al-m').querySelector('.on')?.scrollIntoView({inline:'center',block:'nearest'});$('al-m').querySelector('.on')?.focus({preventScroll:true});return}
if(b=q('[data-gj]')){const g=b.dataset.gj;XG=g;xcarga();return}
if(q('[data-guia]')){LS.s('guia',1);guia();return}
if(q('[data-gx]')||e.target.id=='guia'){$('guia').close();return}
if(b=q('[data-tj]')){XG=b.dataset.tj;XS='jug';location.hash='jugadores';return}
for(const [k,f] of [['xs',v=>{XS=v}]])if(b=q(`[data-${k}]`)){const v=b.dataset[k],pa=b.parentNode;f(v);xcarga();pa.querySelector(`[data-${k}="${v}"]`)?.focus({preventScroll:true});return}
if(b=q('[data-mk]')){MK=b.dataset.mk;if(TAB!='picks')location.hash='picks';pintaP();const y=$('filas').offsetTop-$('merc').parentNode.offsetHeight-54;if(scrollY>y)scrollTo(0,y);const o=$('merc').querySelector('.on');o.scrollIntoView({inline:'center',block:'nearest'});o.focus({preventScroll:true});return}
if(b=q('[data-xo]')){const k=b.dataset.xo;XO=XO[0]==k?[k,-XO[1]]:[k,k=='n'?1:-1];const c=$('x-filas').querySelector('.calor').scrollLeft;xpinta();$('x-filas').querySelector('.calor').scrollLeft=c;$('x-filas').querySelector(`[data-xo="${k}"]`)?.focus({preventScroll:true});return}
if(b=q('.graf div')){marca(b);return}
if(b=q('[data-fv]')){FI.v=b.dataset.fv;$('ficha').dib();return}
if(q('[data-ms]')){FI.mas=1;$('ficha').dib();return}
const cambia=(p,k,l)=>{SEL=['x',p.g,eqDe(p),p.n,k,l].join('~');$('ficha').dataset.id=SEL;history.replaceState(null,'','#'+TAB+'/'+encodeURIComponent(SEL));$('ficha').dib()};
if(b=q('[data-ln]')){const p=busca(SEL);cambia(p,p.k,Math.max(1,p.l+ +b.dataset.ln));return}
if(b=q('[data-mt]')){const p=busca(SEL),k=b.dataset.mt;if(k!=p.k)cambia(p,k,lineaX(FD.me,k)[0]||1);return}
if(q('[data-rel]')){relac();return}
if(q('[data-sh]')){comparte();return}
if(q('[data-j]')){guarda(SEL,{j:MAR[SEL]?.j?0:1});return}
if(q('[data-gu]')){const p=busca(SEL),H=hoyDe(FD.me,p.k,p.l);mios({li:'mio',ul:(FD.me?.log||[]).slice(-10).map(z=>[V[p.k](z),z.o,z.h]),g:p.g,t:p.t,n:p.n,k:p.k,l:p.l,q:p.n+' '+lin(p.k,p.l),...(p.p||H.p?{p:p.p||H.p}:{})});$('ficha').dib();return}
if(q('[data-del]')){const p=busca(SEL),m=p.li=='mio'?p:MIOS.find(z=>z.n==p.n&&z.k==p.k&&z.l==p.l);if(p.li=='mio')location.hash=TAB;if(m)mios(m,1);if(SEL&&p.li!='mio')$('ficha').dib()}});
$('ficha').addEventListener('change',async e=>{const k=e.target.dataset.fx;if(!k)return;FI[k]=e.target.value;if(k!='te'&&FI[k]&&FI.v=='10')FI.v='T';$('ficha').dib();if(k=='te'&&FI.te&&!FD['t'+FI.te]){const D=FD,y=FI.te;try{D['t'+y]=await ESP.log(D.me.id,y);if(!D['t'+y].length)throw 0}catch(x){D['t'+y]=null;D.err='No hay partidos de la temporada pasada.'}if(D==FD&&SEL)$('ficha').dib()}});
addEventListener('keydown',e=>{if(e.key=='Escape'&&SEL&&innerWidth<1040)location.hash=TAB});
$('busca').addEventListener('input',e=>{XQ=e.target.value;if(XD.j)xpinta()});
const marca=b=>{const G=b.parentNode,on=b.classList.contains('ac')&&!G.matches(':hover');G.querySelectorAll('.ac').forEach(x=>x.classList.remove('ac'));if(!on)b.classList.add('ac');$('cap').textContent=on?$('cap').dataset.b:b.dataset.d};
$('ficha').addEventListener('pointerover',e=>{const b=e.pointerType=='mouse'&&e.target.closest('.graf div');if(b&&!b.classList.contains('ac'))marca(b)});$('ficha').addEventListener('focusin',e=>{if(e.target.matches('.graf div')&&!e.target.classList.contains('ac'))marca(e.target)});
$('x-merc').addEventListener('change',e=>{XK=e.target.value;xcarga()});$('x-tipo').addEventListener('change',e=>{if(XS=='riv')XP=e.target.value;else XR=e.target.value;xcarga()});
$('act').addEventListener('click',()=>RED?refresca():carga(F0));
