"""Setzt den Planer zusammen: Schriften, Stil, Symbole, Seite und Programm in einer Datei."""
import json, os, re, sys
ZIEL = os.environ.get('ZIEL', '/home/claude')  # dort entstehen planer/index.html (Fassung in Claude) und web/ (eigene App)
J = lambda x: json.dumps(x, ensure_ascii=False)
import designs
p, a, css = open('page.html').read(), open('app.js').read(), open('style.css').read()
IC = []
ZAHN = re.findall(r' d="([^"]+)"', open('zahnrad.svg').read())[0]
orte = [re.match(r'(.+) (-?[\d.]+) (-?[\d.]+)$', z).groups() for z in open('orte.txt').read().strip().split('\n')]
geb = open('gebete.js').read().strip()
a = a.replace('/*ZAHNRAD*/', ZAHN).replace('/*DESIGNS*/', J(designs.NAMEN)).replace('/*SCHRIFTEN*/', J([[f[0], f[1]] for f in designs.FONTS])).replace('/*GEBETE*/', geb).replace('/*ORTSLISTE*/', 'const ORTE=' + J([[n, float(x), float(y)] for n, x, y in orte]) + ';')
def gr(px): return 'var(--zz)' if float(px) > 27 else 'var(--z)'
css = re.sub(r'(font(?:-size)?:[^;}]*?)calc\((\d+(?:\.\d+)?)px\*var\(--kk\)\)', lambda m: f'{m[1]}calc({m[2]}px*var(--kk)*{gr(m[2])})', css)
css = re.sub(r'(font-size:)(\d+(?:\.\d+)?)px', lambda m: f'{m[1]}calc({m[2]}px*{gr(m[2])})', css)
css = re.sub(r'(font:\d+ )(\d+(?:\.\d+)?)px', lambda m: f'{m[1]}calc({m[2]}px*{gr(m[2])})', css)
css = re.sub(r'(?<![-\w])hyphens:(auto|manual|none)', r'-webkit-hyphens:\1;hyphens:\1', css)  # Safari vor Version 17 kennt nur die Schreibweise mit -webkit-
css = css.replace('/*FARBEN*/', designs.css()).replace('/*SCHRIFTEN*/', ':root{--z:1;--zz:1}\n' + designs.schriften())
KOPF = '''<meta name="claude:search" content="Ein persönlicher Tagesplaner auf Deutsch aus Kacheln, die man verschieben und ausblenden kann. Zeigt groß, was jetzt dran ist und wie lange noch, dazu Stimmung, Tabletten, Gebete mit Uhrzeiten nach UOIF, Wasser, Aufgaben, Routinen, das größte Projekt und Journal. Ein Tag in groß oder die ganze Woche zum Abhaken, Fokus-Timer, kleiner Tag, frei änderbare Lebensbereiche mit Zeitplan, Lebensrad, Listen, Überblick und Wochenbrief. Drei Designs, hell und dunkel. Claude sortiert Gedanken in Aufgaben. Auch: Habit Tracker, To-do-Liste, Life Planner.">
<script type="application/json" id="claude-artifacts-manifest">{"permissions":["notifications","menu-bar"]}</script>'''
def seite(kopf, mehr='', vor=''):
    q = p.replace('<!--KOPF-->', kopf).replace('/*STYLE*/', css).replace('/*FONTS*/', open('fonts.css').read()).replace('<!--MEHR-->', mehr)
    return q.replace('<!--APP-->', vor + '<script>\n' + ('if(!window.PYzu)' if vor else '') + '{\n' + a + '\n}\n</script>')
def fuellen(q, leer, dialog):
    return q.replace('<!--LEER-->', leer).replace('<!--DIALOG-->', dialog)
IN_CLAUDE = '<h3>Als App auf iPhone, iPad und Mac</h3><button class="soft" data-a="app" style="justify-self:start">Einrichten</button><div class="row"><button class="go" data-a="close">Fertig</button></div>'
CLAUDE_KARTE = '<div class="w stk" id="umz" hidden></div>\n'
CLAUDE_DIALOG = '''<dialog id="d-app" aria-labelledby="aph"><div><h2 id="aph" tabindex="-1" style="outline:0">Als App auf iPhone, iPad und Mac</h2><p>Mit eigenem Symbol, ohne Claude zu öffnen. Deine Einträge nimmst du einmal mit.</p><div class="box st"><b>1. Einträge kopieren</b><button class="go" id="apk" data-a="mit">Kopieren</button></div><textarea id="mitt" hidden readonly rows="3" aria-label="Deine Einträge zum Kopieren"></textarea><div class="box st"><b>2. App öffnen</b><a class="soft" id="apl" href="https://faxtush.github.io/#neu" target="_blank" rel="noopener">Öffnen</a></div><p class="mut sm">Dort führt dich die App Schritt für Schritt weiter.</p><div class="row"><button class="txt" data-a="close" style="margin-left:auto">Schließen</button></div></div></dialog>
'''
# Eigene Seite
EIGEN_KOPF = '''<meta name="description" content="Persönlicher Tagesplaner">
<meta name="robots" content="noindex"><meta name="fassung" content="<!--FASSUNG-->">
<meta name="theme-color" content="#e9eefc" media="(prefers-color-scheme:light)"><meta name="theme-color" content="#05060f" media="(prefers-color-scheme:dark)">
<meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="Project You"><meta name="apple-mobile-web-app-status-bar-style" content="default">
<link rel="apple-touch-icon" href="icon-180.png"><link rel="icon" type="image/png" href="icon-192.png">
<script>/* Safari nimmt beim Hinzufügen die Adresse, die gerade offen ist. Alle anderen brauchen das Manifest */if(!/iP(hone|ad|od)/.test(navigator.platform)&&!(/Mac/.test(navigator.platform)&&(navigator.maxTouchPoints>1||!/Chrome|Firefox|Edg/.test(navigator.userAgent)))){const l=document.createElement('link');l.rel='manifest';l.href='manifest.webmanifest';document.head.append(l)}</script>'''
EIGEN_MEHR = '<h3>Gebetszeiten und Wetter</h3><button class="soft" data-a="ort" style="justify-self:start">Stadt ändern</button><h3>iPhone, iPad und Mac</h3><div class="row"><button class="soft" data-y="auf">Daten und Geräte</button><button class="soft" data-y="korb">Papierkorb</button></div><div class="row"><button class="go" data-a="close">Fertig</button></div>'
EIGEN_DIALOG = '<dialog id="d-sync" aria-labelledby="sh1"><div><h2 id="sh1" tabindex="-1" style="outline:0">Daten und Geräte</h2><div id="syn"></div></div></dialog>\n<dialog id="d-korb" aria-labelledby="koh"><div><h2 id="koh" tabindex="-1" style="outline:0">Papierkorb</h2><div id="ko-l" class="stk" style="gap:8px"></div><div id="ko-k" class="stk" style="gap:8px"><p class="mut sm">Von jedem Tag der letzten zwei Wochen liegt außerdem eine ganze Kopie auf diesem Gerät.</p><div class="row nw"><select id="ko-t" aria-label="Tag der Kopie"></select><button type="button" class="soft" data-y="kopsp">Speichern</button></div></div><div class="row"><button type="button" class="txt" data-a="close" style="margin-left:auto">Schließen</button></div></div></dialog>\n'
SW = '''/* Offline: Die Seite kommt aus dem Netz, wenn es schnell geht, sonst aus dem Speicher */
const V='project-you-%s',D=['./','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(D.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;const u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin||u.pathname.endsWith('/post.json'))return;
 e.respondWith((async()=>{const c=await caches.open(V),seite=r.mode==='navigate',k=seite?'./':r,alt=await c.match(k,{ignoreSearch:true});
  const netz=fetch(seite?new Request('./',{cache:'no-cache'}):r).then(a=>{if(a.ok)c.put(k,a.clone());return a});
  if(!alt)return netz;if(!seite){netz.catch(()=>{});return alt}
  return Promise.race([netz.catch(()=>alt),new Promise(f=>setTimeout(()=>f(alt),2500))]).then(a=>a.ok?a:alt)})())});
'''
LIZENZ = '''Project You

Schriften, alle unter der SIL Open Font License 1.1: Space Grotesk, Instrument Serif, Outfit, Fraunces, Nunito, Quicksand
Zahnrad: Phosphor Icons, MIT License, Copyright (c) 2023 Phosphor Icons
Wetterdaten: Open-Meteo.com, CC BY 4.0, https://open-meteo.com/

Diese Seite enthält keine persönlichen Daten. Alle Einträge liegen im Browser auf dem eigenen Gerät
und auf Wunsch verschlüsselt in einem eigenen Gist.
'''
if __name__ == '__main__':
    import hashlib, os
    open('p.js', 'w').write('{\n' + a + '\n}')
    c = fuellen(seite(KOPF, IN_CLAUDE), CLAUDE_KARTE, CLAUDE_DIALOG)
    os.makedirs(ZIEL + '/planer', exist_ok=True)
    open(ZIEL + '/planer/index.html', 'w').write(c)
    W = ZIEL + '/web/'
    os.makedirs(W, exist_ok=True)
    e = fuellen(seite(EIGEN_KOPF, EIGEN_MEHR, '<script>\n' + open('eigen.js').read() + '</script>\n'), '<div class="w pad stk" id="leer" hidden></div>\n', EIGEN_DIALOG)
    fa = hashlib.sha256(e.encode()).hexdigest()[:10]
    e = e.replace('<!--FASSUNG-->', fa)
    open(W + 'index.html', 'w').write(e)
    open(W + 'sw.js', 'w').write(SW % fa)
    open(W + 'manifest.webmanifest', 'w').write(J({'name': 'Project You', 'short_name': 'Project You', 'lang': 'de', 'start_url': './', 'scope': './', 'display': 'standalone', 'background_color': '#e9eefc', 'theme_color': '#e9eefc', 'icons': [{'src': 'icon-192.png', 'sizes': '192x192', 'type': 'image/png'}, {'src': 'icon-512.png', 'sizes': '512x512', 'type': 'image/png', 'purpose': 'any maskable'}]}))
    open(W + 'LIZENZEN.txt', 'w').write(LIZENZ)
    open(W + '.nojekyll', 'w').write('')
    open(W + 'robots.txt', 'w').write('User-agent: *\nDisallow: /\n')
    for n in ('<!--KOPF-->', '<!--LEER-->', '<!--MEHR-->', '<!--DIALOG-->', '<!--APP-->', '/*FARBEN*/', '/*ZAHNRAD*/', '/*DESIGNS*/'):
        if n in c or n in e: sys.exit('Platzhalter übrig: ' + n)
    print('in Claude', len(c) // 1024, 'KB | eigene Seite', len(e) // 1024, 'KB')
