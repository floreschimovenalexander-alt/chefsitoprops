# combinadas en vivo, con el archivo real de hoy y un ESPN de mentira
import asyncio,json,re,subprocess,time,os,shutil
from playwright.async_api import async_playwright
PU=8143;U=f'http://127.0.0.1:{PU}/';shutil.rmtree('vivo',ignore_errors=True);os.makedirs('vivo')
for x in ('index.html','sw.js','manifest.webmanifest'):shutil.copy('repo/'+x,'vivo/')
shutil.copytree('repo/iconos','vivo/iconos');shutil.copytree('repo/descargar','vivo/descargar');shutil.copytree('/home/claude/chefsitoprops/datos','vivo/datos')
D=json.load(open('vivo/datos/2026-12-29.json'));P={p['id']:p for p in D['picks']};HOY=next(c for c in D['combi'] if c['id']=='hoy')
sv=subprocess.Popen(['node','sim/servidor.mjs','vivo',str(PU)],env={**os.environ,'AHORA':'2026-12-29T14:00:00Z'});time.sleep(.7)
EST={'st':'pre','hizo':{},'out':[]}
AB={'SAS':'SA','NOP':'NO','GSW':'GS','NYK':'NY','UTA':'UTAH','WAS':'WSH'}
def tabla():
    ev=[]
    for i,g in enumerate(D['partidos']):
        h,m=map(int,g['h'].split(':'));st=EST['st'] if EST['st']!='in' or h<22 else 'pre'
        ev.append({'id':g['e'],'date':'2026-12-30T%02d:%02dZ'%((h+5)%24,m),'season':{'type':2},'status':{'type':{'state':st,'name':'X','completed':st=='post'},'period':3,'displayClock':'5:00'},'competitions':[{'competitors':[{'homeAway':'home','score':'70','team':{'id':str(100+i*2),'abbreviation':AB.get(g['l'],g['l'])}},{'homeAway':'away','score':'66','team':{'id':str(101+i*2),'abbreviation':AB.get(g['v'],g['v'])}}]}]})
    return {'events':ev}
def resumen(e):
    g=next(g for g in D['partidos'] if str(g['e'])==e);o=[]
    for t in (g['v'],g['l']):
        A=[]
        for n in g['q'][t]:
            s=EST['hizo'].get(n,{});A.append({'starter':True,'athlete':{'id':'1','displayName':n},'stats':['30',str(s.get('P',5)),str(s.get('R',2)),str(s.get('A',1)),f"{s.get('t',0)}-5",'1']})
        o.append({'team':{'abbreviation':AB.get(t,t)},'statistics':[{'names':['MIN','PTS','REB','AST','3PT','TO'],'athletes':A}]})
    return {'boxscore':{'players':o}}
async def ruta(r):
    u=r.request.url
    if '/injuries' in u:return await r.fulfill(json={'injuries':[{'injuries':[{'status':'Out','athlete':{'displayName':n,'team':{'abbreviation':t}}} for n,t in EST['out']]}]})
    if 'scoreboard' in u:return await r.fulfill(json=tabla())
    if 'summary' in u:return await r.fulfill(json=resumen(re.search(r'event=(\d+)',u)[1]))
    await r.abort()
async def main():
    async with async_playwright() as pw:
        b=await pw.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);c=await b.new_context(viewport={'width':390,'height':844},device_scale_factor=2,has_touch=True,timezone_id='America/Lima',service_workers='block');p=await c.new_page();er=[];p.on('pageerror',lambda e:er.append(str(e)))
        await p.clock.install(time='2026-12-29T21:16:00Z');await c.route('**/*espn.com/**',ruta);await c.route('**/fonts.googleapis.com/**',lambda r:r.abort());await c.add_init_script("localStorage.setItem('mc.18','1');localStorage.setItem('mc.guia','1')")
        tx=lambda s:p.evaluate("s=>[...document.querySelectorAll(s)].map(x=>x.innerText.replace(/\\s+/g,' ')).join(' || ')",s)
        ps=[P[i] for i in HOY['j']];print('hoy:',[(q['n'],q['k'],q['l']) for q in ps])
        await p.goto(U);await p.wait_for_timeout(900);print('portada:',await tx('.bol.he'))
        # armar la propia: tres picks, la cuota y el porcentaje deben ser los de la cuenta
        await p.evaluate("location.hash='combinadas'");await p.wait_for_timeout(200);await p.click('[data-arm]');await p.wait_for_timeout(200)
        el=[q for q in D['picks'] if q['li']=='final' and q['g'] in ('CHI@ATL','BKN@POR','HOU@LAL')][:14:6];cu=1;pr=1
        for q in el:await p.evaluate("i=>document.querySelector(`#filas [data-ab=\"${i}\"]`).click()",q['id']);cu*=q['cu'];pr*=q['p']/100*.97
        print('mesa:',await tx('#mesa'),'| debe ser',round(cu,2),round(100*pr));await p.click('[data-listo]');await p.wait_for_timeout(200);print('la tuya:',(await tx('#b-mia'))[:170])
        # quitar uno
        await p.click('#b-mia .qx');await p.wait_for_timeout(100);print('sin uno:',(await tx('#b-mia .boh')))
        await p.reload();await p.wait_for_timeout(900);print('al volver:',await tx('#b-mia .boh'),'|',await tx('#mesa'))
        # baja de última hora
        EST['out']=[(ps[1]['n'],AB.get(ps[1]['t'] if len(ps[1]['t'])==3 else '',ps[1]['t']))];g=ps[1]['g'].split('@');EST['out']=[(ps[1]['n'],AB.get(g[1],g[1]) if ps[1]['t'] in ('l',g[1]) else AB.get(g[0],g[0]))]
        await p.reload();await p.wait_for_timeout(1200);await p.evaluate("(x=>x&&x.click())(document.querySelector('[data-bo=hoy][aria-expanded=false]'))");await p.wait_for_timeout(100);print('baja:',(await tx('#b-hoy .avb')),'|',(await tx('#b-hoy .fila.fuera')));EST['out']=[]
        # en vivo: el primero ya cumplió, el segundo va en camino
        EST['st']='in';k=ps[0]['k'];EST['hizo'][ps[0]['n']]={k[0]:ps[0]['l']+1};await p.clock.set_fixed_time('2026-12-30T01:40:00Z');await p.reload();await p.wait_for_timeout(1500);await p.evaluate("(x=>x&&x.click())(document.querySelector('[data-bo=hoy][aria-expanded=false]'))");await p.wait_for_timeout(200);print('vivo:',(await tx('#b-hoy'))[:330]);print(await p.evaluate("[...document.querySelectorAll('#b-hoy .tro i')].map(x=>x.className)"));await p.screenshot(path='t5/C-vivo.png')
        await p.evaluate("location.hash='picks'");await p.wait_for_timeout(300);print('portada:',await tx('.bol.he'));await p.screenshot(path='t5/C-vivo2.png');await p.evaluate("location.hash='otros'");await p.wait_for_timeout(300);print('otros:',await tx('#frase'));await p.screenshot(path='t5/C-vivo3.png')
        EST['st']='post';await p.evaluate("location.hash='combinadas'");await p.reload();await p.wait_for_timeout(1500);print('fin:',await tx('.boh'));print(er);await b.close()
try:asyncio.run(main())
finally:sv.kill()
