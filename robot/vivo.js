// Cálculo en vivo (v11, 2-ene). Lo usan la app y los guiones. Medido con 5 436 partidos de cinco temporadas (total, ganador) y 2 990 jugador-partido de esta (cuarto por cuarto)
(()=>{const VI=globalThis.VI={};
const lg=p=>{p=Math.min(.995,Math.max(.005,p));return Math.log(p/(1-p))},sg=x=>1/(1+Math.exp(-x)),tope=(x,a,b)=>Math.min(b,Math.max(a,x));
const phi=x=>{const t=1/(1+.3275911*Math.abs(x)/Math.SQRT2),e=1-((((1.061405429*t-1.453152027)*t+1.421413741)*t-.284496736)*t+.254829592)*t*Math.exp(-x*x/2);return x>0?(1+e)/2:(1-e)/2};
const nodo=(X,Y,x)=>{if(x<=X[0])return Y[0];for(let i=1;i<X.length;i++)if(x<=X[i])return Y[i-1]+(Y[i]-Y[i-1])*(x-X[i-1])/(X[i]-X[i-1]);return Y.at(-1)};
const MIN=[0,12,24,36,48];
// parte del total (y de lo que hace un titular) que toca en cada cuarto. El último anota menos
const ST=[.2522,.2505,.2533,.241],SJ={P:[.264,.246,.267,.222],R:[.274,.252,.252,.223],A:[.289,.24,.267,.205],t:[.286,.23,.28,.204]};
const queda=(S,el)=>{let r=0;for(let i=0;i<4;i++)r+=S[i]*tope(1-(el-12*i)/12,0,1);return r};
// minutos jugados con el cuarto y el reloj en segundos
VI.min=(per,seg)=>per<=4?12*per-seg/60:48+5*(per-4)-seg/60;
// total del partido: lo que va + lo normal de lo que falta. Un arranque rápido o lento no cambia lo que viene. Al final, los partidos apretados suben
const SDT=[[0,12,24,36,42,45,46,47,48],[17.9,15.9,13.6,10.2,8,6.6,6,4.2,1.5]],FINAL=[[3,4.3],[8,1.9],[14,1.2],[99,-.7]];
VI.total=({tot,va,el,dif=0})=>{if(el>=48){const q=Math.max(0,5-(el-48)%5);return {mu:va+4.6*q,sd:Math.max(1.2,2.6*Math.sqrt(q))}}const ex=FINAL.find(f=>Math.abs(dif)<=f[0])[1]*tope((el-36)/6,0,1);return {mu:va+tot*(queda(ST,el)+.0052)+ex,sd:nodo(...SDT,el)}};
VI.mas=(z,l)=>phi((z.mu-l)/z.sd);
// quién gana y los puntos de un equipo. sp = puntos de favorito (negativo si no lo es), dif = ventaja que lleva
VI.gana=({sp,dif,el})=>{if(el>=48)return phi(dif/Math.max(1,2.2*Math.sqrt(Math.max(.2,5-(el-48)%5))));const f=1-el/48;return phi((dif*(1-nodo(MIN,[0,.31,.233,.14,0],el))+sp*f*nodo(MIN,[1,1.06,1.15,1.16,1.16],el))/Math.max(.8,nodo([0,12,24,36,42,46,48],[13.5,12.5,10.8,8,6,3.6,.8],el)))};
VI.equipo=({tot,sp,va,el,dif})=>({mu:va+(tot+sp)/2*(queda(ST,el)+.0052),sd:nodo([0,12,24,36,42,46,48],[11.2,10.1,8.7,6.5,5.1,3.5,1],el)});
// lo que le falta a un jugador. m = su media de hoy antes del partido, va = lo que lleva. b = [fijo, si va caliente, margen final esperado, faltas de más, dispersión] al 1.er cuarto, al descanso y al 3.º
const B={P:[[.05,.104,-.042,-.118,6],[.076,.169,-.076,-.025,2.5],[.319,.178,-.308,0,1.5]],R:[[.036,.143,-.028,-.119,14],[.078,.152,-.074,-.05,9],[.292,.139,-.278,0,4]],A:[[.043,.189,-.044,-.049,25],[.083,.186,-.077,-.087,25],[.236,.171,-.221,0,6]],t:[[.031,.04,-.035,-.141,9],[.062,.143,-.064,-.105,9],[.3,.12,-.3,0,4]]},R0={P:7,R:14,A:25,t:9};
// margen final esperado: un favorito que va perdiendo deja el partido vivo y sus titulares siguen jugando (8 a 14% más); uno que gana de paliza los sienta (28% menos)
VI.margen=({sp,dif,el})=>dif+sp*(1-el/48);
VI.resta=(k,{m,va,el,sp=0,dif=0,pf=0})=>{m=Math.max(.15,m);const q=queda(SJ[k],el),b=i=>nodo(MIN,[i<4?0:R0[k],B[k][0][i],B[k][1][i],B[k][2][i],B[k][2][i]],el),ca=tope((va-m*(1-q))/Math.max(1,m),-1,1.5);return {mu:m*q*Math.exp(b(0)+b(1)*ca+b(2)*Math.abs(VI.margen({sp,dif,el}))/10+b(3)*Math.max(0,pf-el/12)),r:b(4)}};
const nb=(mu,r,n)=>{if(n<1)return 1;const p=r/(r+mu);let c=0,t=p**r;for(let i=0;i<n;i++){c+=t;t*=(r+i)/(i+1)*(1-p)}return tope(1-c,0,1)};VI.nb=nb;
const RS={RA:[20,17,10,4,4],PRA:[10,8,5,2,2],PR:[10,8,5,2,2],PA:[8,6,4,2,2]};
// probabilidad de llegar a y. p0 = la de antes del partido (ya con la casa): pesa menos cuanto más se ha jugado
VI.jug=(k,y,s,p0)=>{const ne=y-(s.va||0);if(ne<=0)return 1;let p,z;if(B[k]){z=VI.resta(k,s);p=nb(z.mu,z.r,ne)}else{let mu=0;for(const c of k)mu+=VI.resta(c,{...s,m:s.ms[c],va:s.vs[c]}).mu;p=nb(mu,nodo(MIN,RS[k],s.el),ne)}
if(p0!=null&&s.el<48){const o={...s,el:0,va:0,dif:0,pf:0,vs:{P:0,R:0,A:0,t:0}},q0=VI.jug(k,y,o);p=sg(lg(p)+(lg(p0)-lg(q0))*(1-s.el/48))}return p};
// robos, tapones, pérdidas y tiros: de la probabilidad de antes se saca la media y se le deja solo lo que falta
VI.otra=(y,p0,s)=>{const ne=y-(s.va||0);if(ne<=0)return 1;let a=.01,b=40;for(let i=0;i<40;i++){const c=(a+b)/2;nb(c,12,y)>p0?b=c:a=c}const z=VI.resta('R',{m:5,va:5*(1-queda(SJ.R,s.el)),el:s.el,sp:s.sp,dif:s.dif,pf:s.pf});return nb(a*z.mu/5,12,ne)};
})();
