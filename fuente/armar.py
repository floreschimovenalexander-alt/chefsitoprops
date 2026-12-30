# Junta las piezas de esta carpeta y crea index.html, listo para subir.
# Uso: python armar.py
import os,hashlib
AQUI=os.path.dirname(os.path.abspath(__file__));NOM='Chefsito Props'
def lee(f):
    with open(os.path.join(AQUI,*f.split('/')),encoding='utf-8') as x:return x.read()
M=lee('marca.svg.txt').strip()
css=lee('v6.css')
js='\n'.join(lee('v6/'+f).rstrip('\n') for f in ('1datos.js','2picks.js','2graficos.js','2combi.js','2lineas.js','3ficha.js','5explorar.js','4vivo-datos.js','5resultados.js','6guardar.js','7eventos.js','8rutas.js'))
gorro='<path d="M178 262'+M.split('<path d="M178 262')[1].replace('#0f1a24','#2a1406').replace('#f3f5f6','#fff').replace('stroke-width="14"','stroke-width="13"')
marca='<rect width="512" height="512" rx="116" fill="#ff8d45"/><g fill="none" stroke="#2a1406" stroke-opacity=".8" stroke-width="15"><path d="M256 0V512M0 300H512M74 15C192 135 192 395 74 497M438 15C320 135 320 395 438 497"/></g><g transform="translate(256 250) scale(1.42) translate(-256 -161)">'+gorro+'</g>'
s=f'''<!DOCTYPE html>
<html lang="es" data-tema="oscuro">
<head>
<meta charset="utf-8">
<title>Chefsito Props</title>
<!--CABEZA-->
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,400..900&display=swap">
<script>try{{const t=JSON.parse(localStorage.getItem('mc.tema'));if(t)document.documentElement.dataset.tema=t}}catch(e){{}}</script>
<style>
{css}</style>
</head>
'''+lee('v6/cuerpo.html').replace('<!--MARCA-->',marca)+'<script>\n{\n'+js+'\n}\n</script>\n<!--PIE-->\n</body>\n</html>\n'
s=s.replace('<html lang="es" data-tema','<html lang="es" data-app data-tema').replace('<!--CABEZA-->',f'''<meta name="description" content="Picks de básquet del día con probabilidad, porqué y riesgo. El marcador se actualiza solo.">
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
s=s.replace('<!--DIALOGOS-->',lee('v6/dialogos.html')).replace('<!--PIE-->',lee('v6/pie.html'))
s=s.replace('data-app data-tema','data-app="'+hashlib.sha1(s.encode()).hexdigest()[:10]+'" data-tema',1)
with open(os.path.join(AQUI,'index.html'),'w',encoding='utf-8',newline='\n') as x:x.write(s)
print('Listo: index.html')
