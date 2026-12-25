"""Schickt Einträge verschlüsselt in die eigene App. Aufruf: python3 post.py <Schlüssel> <post.json> < nachricht.json
Nachricht: {"s": "Claude hat „Zahnarzt“ eingetragen.", "items": {"c1": {"type": "task", "text": "Zahnarzt", "date": "2027-01-11", "zeit": "09:30", "list": "Gesundheit", "done": false, "steps": []}}, "days": {}, "weg": []}
Bei vorhandenen Einträgen reichen die Felder, die sich ändern. Der Schlüssel steht im Planer in Claude (Datenbank, Eintrag „post“, Feld k) und gehört nicht ins Repository."""
import base64, json, os, secrets, sys, time
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
k, ziel = base64.b64decode(sys.argv[1]), sys.argv[2]
m = json.load(sys.stdin); m['t'] = int(time.time() * 1000)
for i, x in m.get('items', {}).items():
    if 'type' in x: x.setdefault('at', m['t'])
alt = json.load(open(ziel)) if os.path.exists(ziel) else {'v': 1, 'n': []}
iv = secrets.token_bytes(12); b = lambda x: base64.b64encode(x).decode()
neu = {'id': 'p%x' % m['t'] + secrets.token_hex(3), 'iv': b(iv), 'd': b(AESGCM(k).encrypt(iv, json.dumps(m, ensure_ascii=False).encode(), None))}
grenze = m['t'] - 90 * 864e5
alt['n'] = [x for x in alt['n'] if int(x['id'][1:12], 16) > grenze] + [neu]
json.dump(alt, open(ziel, 'w'))
print('bereit:', neu['id'], len(alt['n']), 'Nachricht(en)')
