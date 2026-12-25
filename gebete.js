/* Gebetszeiten aus dem Sonnenstand. UOIF (Musulmans de France): Fajr und Ischa bei 12 Grad unter dem Horizont, Asr bei einfacher Schattenlänge.
   d: Datum als JJJJ-MM-TT, la und lo: Breite und Länge. Ergebnis: Minuten nach Mitternacht Ortszeit, der sechste Wert ist der Sonnenaufgang */
function gebete(d, la, lo) {
  const [y, m, t] = d.split('-').map(Number), R = Math.PI / 180, S = a => Math.sin(a * R), C = a => Math.cos(a * R), zone = -new Date(y, m - 1, t, 12).getTimezoneOffset() / 60;
  const jd = Date.UTC(y, m - 1, t) / 864e5 + 2440587.5 - lo / 360;
  const sonne = h => { const D = jd + h / 24 - 2451545, g = 357.529 + .98560028 * D, q = 280.459 + .98564736 * D, L = q + 1.915 * S(g) + .02 * S(2 * g), e = 23.439 - 3.6e-7 * D;
    const ra = Math.atan2(C(e) * S(L), C(L)) / R / 15, w = q / 15 - ra; return [Math.asin(S(e) * S(L)) / R, w - 24 * Math.round(w / 24)] };
  const mittag = h => 12 - sonne(h)[1], bogen = (a, h, s) => mittag(h) + s * Math.acos((-S(a) - S(sonne(h)[0]) * S(la)) / (C(sonne(h)[0]) * C(la))) / R / 15;
  const asr = h => bogen(-Math.atan(1 / (1 + Math.tan(Math.abs(la - sonne(h)[0]) * R))) / R, h, 1);
  let [f, a, dh, as, mg, i] = [5, 6, 12, 13, 18, 18];
  for (let k = 0; k < 2; k++) { a = bogen(.833, a, -1); dh = mittag(dh); as = asr(as); mg = bogen(.833, mg, 1); const n = 24 - mg + a, x = bogen(12, f, -1), z = bogen(12, i, 1); f = x >= a - n / 5 ? x : a - n / 5; i = z <= mg + n / 5 ? z : mg + n / 5 }
  return [f, dh, as, mg, i, a].map(h => Math.round((h + zone - lo / 15) * 60));
}
