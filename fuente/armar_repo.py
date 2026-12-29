import json,os,shutil
B='/home/claude/app/';O=B+'repo/';NOM='Chefsito Props'
src=open(B+'src/app5.html').read();old=open(B+'build_app.py').read()
def saca(a,b):
    i=old.index(a)+len(a);return old[i:old.index(b,i)]
ix=json.load(open(B+'web/datos/indice.json'));pub=json.load(open(B+'mediacancha/datos/indice.json'));pub['noches']=ix['noches'];pub['dias']=['2026-12-27','2026-12-28']
CU={'b00':1.30,'b01':1.11,'b02':1.29,'b03':1.26,'b04':1.32,'b05':1.23,'b06':1.14,'b07':1.16,'b08':1.28,'b09':1.40,'b10':1.26,'b11':1.52,'b12':1.27,'b13':1.13,'b14':1.26,'b15':1.28,'b16':1.13,'b17':1.11,'b18':1.08,'b19':1.20,'b20':1.23,'b21':1.30,'b22':1.45,'b23':1.40,'b24':1.55}
os.makedirs(O+'datos',exist_ok=True);os.makedirs(O+'manual',exist_ok=True)
d27=json.load(open(B+'web/datos/2026-12-27.json'));d27['picks']=[p for p in d27['picks'] if p['li']=='final'];d27['cerrado']=1
d28=json.load(open(B+'web/datos/2026-12-28.json'))
d28['picks']=[p for p in d28['picks'] if p['li']!='auto']
for p in d28['picks']:p['cu']=CU.get(p['id'],p.get('cu'))
j27=json.load(open(B+'web/datos/2026-12-27-j.json'))
D={'indice':pub,'2026-12-27':d27,'2026-12-28':d28,'2026-12-27-j':j27}
def w(f,o):json.dump(o,open(f,'w'),ensure_ascii=False,separators=(',',':'))
for k,v in D.items():w(O+f'datos/{k}.json',v)
w(O+'manual/2026-12-28.json',d28);shutil.copy(B+'medir/lineas.json',O+'manual/lineas-2026-12-28.json')
s=src.replace('<html lang="es" data-tema','<html lang="es" data-app data-tema').replace('<!--CABEZA-->',f'''<meta name="description" content="Picks de básquet del día con probabilidad, porqué y riesgo. El marcador se actualiza solo.">
<meta name="author" content="Alexander Flores">
<link rel="manifest" href="manifest.webmanifest">
<meta name="theme-color" content="#0a0f1c">
<link rel="icon" href="iconos/icono-192.png">
<link rel="apple-touch-icon" href="iconos/icono-180.png">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="{NOM}">
<meta name="apple-mobile-web-app-status-bar-style" content="black">
<meta property="og:title" content="{NOM}">
<meta property="og:image" content="https://floreschimovenalexander-alt.github.io/chefsitoprops/descargar/portada.jpg">
<meta property="og:url" content="https://floreschimovenalexander-alt.github.io/chefsitoprops/">
<meta property="og:description" content="Picks de básquet del día con probabilidad, porqué y riesgo.">''')
s=s.replace('<!--DIALOGOS-->',open(B+'src/v6/dialogos.html').read()).replace('<!--PIE-->',open(B+'src/v6/pie.html').read())
os.makedirs(O+'descargar',exist_ok=True)
for f in os.listdir(B+'src/descargar'):shutil.copy(B+'src/descargar/'+f,O+'descargar/')
import hashlib;s=s.replace('data-app data-tema','data-app="'+hashlib.sha1(s.encode()).hexdigest()[:10]+'" data-tema',1)
open(O+'index.html','w').write(s)
json.dump({"name":NOM,"short_name":"Chefsito","description":"Picks de básquet del día con probabilidad, porqué y riesgo.","lang":"es","start_url":"./","scope":"./","id":"./","display":"standalone","orientation":"portrait","background_color":"#0a0f1c","theme_color":"#0a0f1c","icons":[{"src":"iconos/icono-192.png","sizes":"192x192","type":"image/png"},{"src":"iconos/icono-512.png","sizes":"512x512","type":"image/png"},{"src":"iconos/icono-512-m.png","sizes":"512x512","type":"image/png","purpose":"maskable"}],"categories":["sports"],"screenshots":[{"src":f"descargar/{i}.jpg","sizes":"780x1688","type":"image/jpeg","form_factor":"narrow","label":t} for i,t in ((1,"Los picks del día"),(2,"Combinadas del día"),(3,"Los partidos de hoy"),(4,"Otros picks por partido"))]},open(O+'manifest.webmanifest','w'),ensure_ascii=False,indent=1)
open(O+'sw.js','w').write(saca("open(o+'sw.js','w').write('''","''')").replace("'icono-192.png'","'iconos/icono-192.png'").replace("mc-1","cp-4"))
os.makedirs(O+'iconos',exist_ok=True)
for f in os.listdir(B+'iconos'):shutil.copy(B+'iconos/'+f,O+'iconos/')
open(O+'README.md','w').write('''# Chefsito Props

Creado por Alexander Flores.

App web de picks de básquet que se instala desde un enlace. Solo para mayores de 18 años.

- `index.html`, `sw.js`, `manifest.webmanifest`, `iconos/`: la app.
- `datos/`: lo que lee la app. Lo escribe el robot; no hace falta tocarlo.
- `manual/AAAA-MM-DD.json`: picks elegidos a mano. Mandan sobre los automáticos de ese día.
- `robot/robot.mjs`: baja los partidos de ESPN, calcula las probabilidades, elige los picks automáticos y califica los del día anterior.
- `.github/workflows/datos.yml`: corre el robot varias veces al día y publica el sitio.

Para probar el robot: `node robot/robot.mjs` (Node 20 o más nuevo).
''')
# vista previa privada
os.makedirs(B+'web',exist_ok=True)
open(B+'web/index.html','w').write(src.replace('<!--CABEZA-->','<meta name="claude:search" content="Picks de NBA por día con probabilidad, cuota aproximada, porqué y riesgo. Cada pick abre una ficha con barras, filtros, cruce con el rival y bajas.">').replace('<!--DIALOGOS-->','').replace('<!--PIE-->',''))
print(len(s),os.listdir(O))
