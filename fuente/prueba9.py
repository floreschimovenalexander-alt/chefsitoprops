# recorrido completo del diseño compacto, con la noche simulada de principio a fin
import asyncio,subprocess,sys,time,urllib.parse,urllib.request,os,base64
from playwright.async_api import async_playwright
SOLO=sys.argv[1] if len(sys.argv)>1 else 'mdc';PU=8138
sv=subprocess.Popen(['node','sim/servidor.mjs','sitio',str(PU)],env={**os.environ,'AHORA':'2026-12-28T14:00:00Z'});time.sleep(.7)
exec(open('vista6.py').read().split("FU=")[1].join(["FU=",""]).split("Q=sys")[0])
U=f'http://127.0.0.1:{PU}/'
async def main():
    async with async_playwright() as pw:
        b=await pw.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
        for nm,w,h,mob,tema in (('m',390,844,True,'oscuro'),('d',1360,860,False,'oscuro'),('c',320,640,True,'claro')):
            if nm not in SOLO:continue
            urllib.request.urlopen(U+'__a?t=2026-12-28T14:00:00Z')
            c=await b.new_context(viewport={'width':w,'height':h},device_scale_factor=1.6 if mob else 1,has_touch=mob,timezone_id='America/Lima',service_workers='block');p=await c.new_page();er=[]
            await p.clock.install(time='2026-12-28T14:00:00Z');p.on('pageerror',lambda e:er.append(str(e)));p.on('response',lambda r:er.append(f'{r.status} {r.url[-40:]}') if r.status>=400 else None)
            async def esp(rt):
                r=urllib.request.urlopen(U+'__e?u='+urllib.parse.quote(rt.request.url,safe=''));await rt.fulfill(body=r.read(),headers={'access-control-allow-origin':'*','content-type':'application/json'})
            await c.route('**/*espn.com/**',esp);await c.route('**/fonts.googleapis.com/**',lambda r:r.fulfill(body=CSS,content_type='text/css'));await c.add_init_script(f"localStorage.setItem('mc.tema','\"{tema}\"')")
            await p.goto(U);await p.wait_for_timeout(400);await p.click('#ed-si');await p.wait_for_timeout(700)
            tx=lambda s:p.evaluate("s=>document.querySelector(s)?.innerText.replace(/\\s+/g,' ')",s);cu=lambda s:p.evaluate("s=>document.querySelectorAll(s).length",s)
            async def ov(x):
                d=await p.evaluate("[document.documentElement.scrollWidth-innerWidth,(f=>f.hidden?0:f.scrollWidth-f.clientWidth)(document.querySelector('#ficha'))]")
                if max(d)>0:print('  DESBORDE',nm,x,d)
            async def foto(x):await ov(x);await p.screenshot(path=f't5/9{nm}-{x}.png')
            vol=lambda:p.evaluate("innerWidth<1040&&document.querySelector('.volver')?.click()")
            print(nm,await tx('#tt'),'|',await tx('#frase'),'| chips',await tx('#merc'));await foto('1')
            for k in ('P','R','A','t','c','e'):
                if await cu(f'[data-mk="{k}"]'):await p.click(f'[data-mk="{k}"]');await p.wait_for_timeout(60);await ov('tipo '+k);print('  ',k,await cu('#filas .fila'),end='')
            print();await p.click('[data-mk="*"]');await p.click('.top [data-guia]');await p.wait_for_timeout(100);await foto('guia');print(' guía',(await tx('#gb'))[:120],'nuevo oculto',await p.is_hidden('#nuevo'));await p.click('[data-gx]')
            await p.click('nav a[href="#partidos"]');await p.wait_for_timeout(300);await foto('partidos');print(' partidos',await cu('.pj'),await tx('#hora'));await p.click('.pj:nth-child(2)');await p.wait_for_timeout(400);await foto('juego');print(' juego',(await tx('#ficha'))[:260])
            await p.evaluate("document.querySelector('#ficha .fila').click()");await p.wait_for_timeout(500);print(' pick desde partido',await tx('#ficha h2'),await p.evaluate('location.hash'));await p.evaluate("history.back()");await p.wait_for_timeout(300);print(' atrás',await p.evaluate("location.hash"),bool(await cu('#ficha .jue')))
            await p.evaluate("document.querySelector('[data-tj]').click()");await p.wait_for_timeout(700);print(' todos los jugadores',await p.evaluate("location.hash"),await tx('#x-juegos .on'),await cu('.calor tbody tr'));await foto('jug')
            await p.click('.calor tbody tr:nth-child(2) .ju');await p.wait_for_timeout(500);await p.evaluate("document.querySelector('[data-ln=\"1\"]').click()");await p.evaluate("document.querySelector('[data-mt=RA]').click()");await p.wait_for_timeout(150);await p.evaluate("document.querySelector('[data-ms]').click()");await p.select_option('[data-fx=d]','1');await p.select_option('[data-fx=te]',index=1);await p.wait_for_timeout(600);await foto('filtros');await p.evaluate("document.querySelector('[data-rel]').click()");await p.wait_for_timeout(150);print(' filtros',(await tx('#ficha .card'))[:160])
            await p.evaluate("document.querySelector('[data-gu]').click()");await p.wait_for_timeout(150)
            async with p.expect_download() as d:await p.evaluate("document.querySelector('[data-sh]').click()")
            await d.value;await vol();await p.wait_for_timeout(200)
            for s in ('rachas','riv','baj'):await p.click(f'[data-xs={s}]');await p.wait_for_timeout(500);await foto(s)
            urllib.request.urlopen(U+'__a?t=2026-12-29T02:20:00Z');await p.click('nav a[href="#partidos"]');await p.click('#act');await p.wait_for_timeout(900);await foto('vivo');print(' vivo',await tx('#hora'),'|',await tx('.pj'));await p.click('.pj');await p.wait_for_timeout(300);await foto('vivoj');print(' cuadro',await cu('#ficha .scroll tr'));await vol();await p.wait_for_timeout(150)
            await p.click('nav a[href="#picks"]');await p.wait_for_timeout(200);await foto('vivop');print(' ',await tx('#frase'))
            urllib.request.urlopen(U+'__a?t=2026-12-29T08:00:00Z');await p.click('nav a[href="#partidos"]');await p.click('#act');await p.wait_for_timeout(900);await foto('fin');await p.click('nav a[href="#picks"]');await p.wait_for_timeout(200);print(' fin',await tx('#frase'),'| chips',await tx('#merc'));await foto('finp')
            await p.click('nav a[href="#resultados"]');await p.wait_for_timeout(200);await foto('res')
            n=await p.evaluate("(async()=>{let m=[],k=0;location.hash='picks';dispatchEvent(new HashChangeEvent('hashchange'));for(const c of ['*','P','R','A','t','c','e']){const b=document.querySelector(`[data-mk='${c}']`);if(!b)continue;b.click();for(const x of [...document.querySelectorAll('#filas .fila')].map(x=>x.dataset.ab)){location.hash='picks/'+encodeURIComponent(x);await new Promise(r=>queueMicrotask(r));dispatchEvent(new HashChangeEvent('hashchange'));k++;const F=document.querySelector('#ficha');if(/undefined|NaN|null/.test(F.innerHTML)||F.scrollWidth>F.clientWidth)m.push(x)}}return k+' malas '+m})()");print(' fichas',n,'ERR',set(er));await c.close()
        await b.close()
try:asyncio.run(main())
finally:sv.kill()
