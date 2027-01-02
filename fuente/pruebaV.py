import asyncio,json,re,subprocess,time,os,shutil
from playwright.async_api import async_playwright
PU=8151;U=f'http://127.0.0.1:{PU}/';shutil.rmtree('vivo',ignore_errors=True);os.makedirs('vivo');R='/home/claude/chefsitoprops/'
for x in ('index.html','sw.js','manifest.webmanifest'):shutil.copy(R+x,'vivo/')
for x in ('iconos','descargar','datos'):shutil.copytree(R+x,'vivo/'+x)
D=json.load(open('/tmp/dia0101.json'));json.dump(D,open('vivo/datos/2027-01-01.json','w'));ix=json.load(open('vivo/datos/indice.json'));ix['dias']=[x for x in ix['dias'] if x<='2027-01-01'];json.dump(ix,open('vivo/datos/indice.json','w'))
sv=subprocess.Popen(['python3','-m','http.server',str(PU),'-d','vivo'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(.8)
AB={'SAS':'SA','NOP':'NO','GSW':'GS','NYK':'NY','UTA':'UTAH','WAS':'WSH'}
S={'SAS@WAS':('post',4,0,120,101),'ORL@DET':('in',2,0,54,65),'LAC@TOR':('in',3,629,47,63),'PHI@MIL':('in',2,290,42,29),'DAL@HOU':('in',3,391,76,62),'BOS@UTA':('in',1,78,29,25)}
BX={'DAL@HOU':{'DAL':[('Naji Marshall',17,6,1,2,0,0),('Morez Johnson Jr.',19,4,7,3,0,3),('Zaccharie Risacher',22,12,4,1,0,3),('Moussa Cisse',19,4,9,0,0,2),('Walter Clayton Jr.',16,8,1,6,2,3),('Santi Aldama',16,15,5,4,1,0)],'HOU':[('Kevin Durant',22,15,3,6,2,1),('Jabari Smith Jr.',21,10,3,1,1,1),('Alperen Sengun',22,14,4,2,0,3),('Fred VanVleet',22,2,1,4,0,2),('Amen Thompson',23,12,3,1,0,0),('Tari Eason',12,3,2,1,1,1)]},
'ORL@DET':{'ORL':[('Tristan da Silva',17,0,2,1,0,0),('Nikola Vucevic',14,11,3,2,1,1),('Wendell Carter Jr.',18,13,4,1,3,2),('Desmond Bane',14,6,5,1,1,4),('Jalen Suggs',13,5,2,4,1,1)],'DET':[('Duncan Robinson',13,5,4,1,1,2),('Jalen Duren',10,9,5,2,0,2),('Isaiah Joe',16,2,4,4,0,0),('Ausar Thompson',16,3,6,4,0,0),('Daniss Jenkins',18,16,1,0,4,1)]}}
def tabla():
    ev=[]
    for i,g in enumerate(D['partidos']):
        h,m=map(int,g['h'].split(':'));st,pe,ck,mv,ml=S[g['g']]
        ev.append({'id':g['e'],'date':'2027-01-02T%02d:%02dZ'%((h+5)%24,m),'season':{'type':2},'status':{'type':{'state':st,'name':'STATUS_HALFTIME' if g['g']=='ORL@DET' else 'X','completed':st=='post'},'period':pe,'clock':ck,'displayClock':f'{ck//60}:{ck%60:02d}'},'competitions':[{'competitors':[{'homeAway':'home','score':str(ml),'team':{'id':str(100+i*2),'abbreviation':AB.get(g['l'],g['l'])}},{'homeAway':'away','score':str(mv),'team':{'id':str(101+i*2),'abbreviation':AB.get(g['v'],g['v'])}}]}]})
    return {'events':ev}
def resumen(e):
    g=next(g for g in D['partidos'] if str(g['e'])==e);o=[]
    for t in (g['v'],g['l']):
        L=BX.get(g['g'],{}).get(t) or [(n,9,4,2,1,0,1) for n in g['q'][t]];A=[{'starter':j<5,'athlete':{'id':'1','displayName':x[0]},'stats':[str(x[1]),str(x[2]),str(x[3]),str(x[4]),f'{x[5]}-5','1',str(x[6]),'0','0','3-8','1-2']} for j,x in enumerate(L)]
        o.append({'team':{'abbreviation':AB.get(t,t)},'statistics':[{'names':['MIN','PTS','REB','AST','3PT','TO','PF','STL','BLK','FG','FT'],'athletes':A}]})
    return {'boxscore':{'players':o}}
async def ruta(r):
    u=r.request.url
    if '/injuries' in u:return await r.fulfill(json={'injuries':[]})
    if 'scoreboard' in u:return await r.fulfill(json=tabla())
    if 'summary' in u:return await r.fulfill(json=resumen(re.search(r'event=(\d+)',u)[1]))
    await r.abort()
async def main():
    os.makedirs('t9',exist_ok=True)
    async with async_playwright() as pw:
        b=await pw.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
        for te,an in (('oscuro',390),('claro',360)):
            c=await b.new_context(viewport={'width':an,'height':844},device_scale_factor=2,has_touch=True,timezone_id='America/Lima',service_workers='block');p=await c.new_page();er=[];p.on('pageerror',lambda e:er.append(str(e)))
            await p.clock.install(time='2027-01-02T03:04:00Z');await c.route('**/*espn.com/**',ruta);await c.route('**/*cdn.nba.com/**',lambda r:r.abort());await c.route('**/fonts.googleapis.com/**',lambda r:r.abort());await c.add_init_script(f"localStorage.setItem('mc.18','1');localStorage.setItem('mc.guia','1');localStorage.setItem('mc.tema','\"{te}\"')")
            tx=lambda s:p.evaluate("s=>[...document.querySelectorAll(s)].map(x=>x.innerText.replace(/\\s+/g,' ')).join(' || ')",s)
            await p.goto(U);await p.wait_for_timeout(1800);print('ahora:',await tx('.vc'));print('filas:',(await tx('#filas .fila .pk'))[:900]);await p.screenshot(path=f't9/ini-{te}.png')
            e=await p.query_selector('.vra');e and await e.scroll_into_view_if_needed();await p.screenshot(path=f't9/rail-{te}.png')
            await p.evaluate("location.hash='partidos/DAL%40HOU'");await p.wait_for_timeout(700);print('ficha:',await tx('.vj'));await p.screenshot(path=f't9/ficha-{te}.png')
            await p.click('[data-lv$="|-1"]');await p.click('[data-lv$="|-1"]');print('menos 2:',await tx('.vt'));await p.click('[data-vk$="|R"]');print('reb:',(await tx('.vg'))[:300]);print('ancho',await p.evaluate("[document.documentElement.scrollWidth,innerWidth,document.querySelector('#ficha').scrollWidth,document.querySelector('#ficha').clientWidth]"),er);await c.close()
        await b.close()
try:asyncio.run(main())
finally:sv.kill()
