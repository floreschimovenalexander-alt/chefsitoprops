import re
B='/home/claude/app/src/v6/';M=open('/home/claude/app/src/marca.svg.txt').read().strip()
css=open('/home/claude/app/src/v6.css').read()
js='\n'.join(open(B+f).read().rstrip('\n') for f in ('1datos.js','2picks.js','2graficos.js','2combi.js','2lineas.js','3ficha.js','5explorar.js','4vivo-jugar.js','4vivo-datos.js','5resultados.js','6guardar.js','6avisos.js','7eventos.js','8rutas.js'))
js=open('/home/claude/chefsitoprops/robot/vivo.js').read().rstrip('\n')+'\nconst VI=globalThis.VI;\n'+js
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
'''+open(B+'cuerpo.html').read().replace('<!--MARCA-->',marca)+'<script>\n{\n'+js+'\n}\n</script>\n<!--PIE-->\n</body>\n</html>\n'
open('/home/claude/app/src/app5.html','w').write(s);open('/home/claude/app/src/marca5.svg.txt','w').write(marca)
open('/tmp/t.js','w').write('{\n'+js+'\n}');print(len(s))
