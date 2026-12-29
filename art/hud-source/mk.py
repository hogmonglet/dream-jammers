import base64
b='data:image/jpeg;base64,'+base64.b64encode(open('bg.jpg','rb').read()).decode();import json
open('hud.html','w').write(open('page.html').read().replace('/*ART*/0',open('art.json').read()).replace('/*ART2*/0',open('art2.json').read()).replace('/*BG*/0',json.dumps(b)))
