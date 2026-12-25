#!/bin/sh
# Baut beide Fassungen: die in Claude (planer/index.html) und die eigene App (web/)
cd "$(dirname "$0")" && cat teil_a.js klug.js zeichnen.js teil_b.js > app.js && python3 bauen.py && node --check p.js && node --check eigen.js && echo ok
