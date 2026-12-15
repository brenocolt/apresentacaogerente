import base64, json, os, sys
D = os.path.dirname(os.path.abspath(__file__))
FD = os.path.join(os.path.dirname(D), 'fonts')
out = sys.argv[1]
fonts = {k: base64.b64encode(open(os.path.join(FD, f), 'rb').read()).decode() for k, f in
         [('unb', 'unbounded.woff2'), ('geist', 'geist.woff2'), ('geistmono', 'geistmono.woff2'), ('news', 'newsreader-it.woff2'), ('anton', 'anton.woff2')]}
notes = json.load(open(os.path.join(D, 'notes.json'), encoding='utf-8'))
js = '\n'.join(open(os.path.join(D, f), encoding='utf-8').read() for f in ['engine.js', 'scenes1.js', 'scenes2.js', 'main.js'])
html = open(os.path.join(D, 'template.html'), encoding='utf-8').read()
html = html.replace('/*__FONTS__*/', json.dumps(fonts)).replace('/*__NOTES__*/', json.dumps(notes, ensure_ascii=False)).replace('/*__DECK__*/', js)
os.makedirs(os.path.dirname(out), exist_ok=True)
open(out, 'w', encoding='utf-8').write(html)
print('ok', len(html))
