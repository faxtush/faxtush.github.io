"""Alle Farben der drei Designs, jeweils hell und dunkel."""
LILA = 'linear-gradient(135deg,#2f55ff,#8b45ff)'
KEGEL = 'conic-gradient(from 210deg,#22d3ff,#5a4bff,#ff5fb8,#22d3ff)'
GLASB = 'linear-gradient(120deg,#1664f2,#5747f7 55%,#a035da)'
NEON = '#c9ff2e'
BUNT = dict(a1='#12b9a6', a2='#ff7a2e', a3='#3f6bff', a4='#8b45ff', a5='#ff4fa0', a6='#f5a800', a7='#19b5e6', a8='#ff4d57', a9='#6a5bff', a10='#2fb86a')
G = lambda h, d=None: (h, h if d is None else d)
D = {
 '1': dict(
  lrd=G('#080a2e'), bg=G('#f3f4f9', '#06070d'), k=G('#ffffff', '#141622'), k2=G('#ffffff', '#2b2f46'), bo=G('transparent'), **{'in': G('#eff1fa', '#1f2233')}, ink=G('#0d0f1a', '#ffffff'), mut=G('#5f647b', '#9da3bb'), rg=G('#7f87a8', '#6b7299'),
  ac=G('#4536e6', '#a79dff'), wa=G('#c9152f', '#ff7d85'), tr=G('#e0e3f0', '#2a2e44'), pr=G(LILA), prb=G(LILA), prc=G('#ffffff'), pl=G(LILA), plc=G('#ffffff'), sh=G('0 6px 22px rgb(30 40 110/.07)', 'none'),
  hb=G('radial-gradient(75% 85% at 100% 0,#2fe6d0 0,rgb(47 230 208/0) 70%),radial-gradient(80% 80% at 105% 95%,#ff5fae 0,rgb(255 95 174/0) 68%),radial-gradient(90% 100% at 0 110%,#7a35ff 0,rgb(122 53 255/0) 75%),#2f55ff'), hbo=G('transparent'), hsh=G('0 16px 40px rgb(80 60 255/.3)', '0 16px 50px rgb(80 60 255/.34)'),
  hi=G('#ffffff'), hm=G('#ffffff'), hf=G('rgb(255 255 255/.2)'), hrg=G('rgb(255 255 255/.85)'), hpr=G('#ffffff'), hpc=G('#4536e6'), hgo=G('#ffffff'), hgc=G('#3525d8'), hz=G('#ffffff'), hbf=G('rgb(255 255 255/.25)'), on=G('#ffffff'),
  sel=G(LILA), sec=G('#ffffff'), ses=G('#ffffff'),
  nb=G('linear-gradient(#ffffff,#ffffff) padding-box,linear-gradient(120deg,#2fd9ff,#4b4bff 45%,#ff5fae) border-box', 'linear-gradient(#141622,#141622) padding-box,linear-gradient(120deg,#2fd9ff,#4b4bff 45%,#ff5fae) border-box'), nbo=G('transparent'), nsh=G('0 12px 34px rgb(80 60 255/.2)', '0 12px 40px rgb(80 60 255/.3)'), ni=G('#0d0f1a', '#ffffff'), nm=G('#4536e6', '#a79dff'), nf=G('#eff1fa', '#1f2233'), nrg=G('#7f87a8', '#6b7299'), npr=G(LILA), npc=G('#ffffff'),
  wb=G('#0b2f8f'), wi=G('#ffffff'), wm=G('#cfdcff'), wf=G('linear-gradient(180deg,#1877c8,#2f55ff)'), wt=G('#1877c8'), wbt=G('#ffffff'), wbc=G('#2338c4'), g1=G('#8fdcff'), g2=G('#2f8bff'),
  dn=G('linear-gradient(115deg,#bff5df,#c4edff)', 'linear-gradient(115deg,#0d5a45,#0f4467)'), dno=G('transparent'), dni=G('#0d0f1a', '#ffffff'), dnm=G('#33505a', '#bfeedd'), dnf=G('rgb(255 255 255/.62)', 'rgb(255 255 255/.13)'),
  sb=G('#ffffff', '#0e1019'), sbf=G('none'), nv=G('rgb(255 255 255/.94)', 'rgb(37 41 64/.96)'), na=G('#eceefa', '#474e76'), nc=G('#0d0f1a', '#ffffff'), ni2=G('#5f647b', '#a9afc8'),
  dlg=G('#f3f4f9', '#11131d'), feld=G('#ffffff', '#222639'), tost=G('#0d0f1a', '#ffffff'), tink=G('#ffffff', '#0d0f1a'), ok=G('#fff'), **{k: G(v) for k, v in BUNT.items()}),
 '2': dict(
  lrd=G('#ffffff', '#0a0a0a'), bg=G('#ffffff', '#000000'), k=G('#f3f3f1', '#161616'), k2=G('#f3f3f1', '#333333'), bo=G('transparent'), **{'in': G('#ffffff', '#262626')}, ink=G('#0a0a0a', '#ffffff'), mut=G('#62625f', '#a0a09c'), rg=G('#878782', '#767672'),
  ac=G('#0a0a0a', NEON), wa=G('#c9152f', '#ff7d85'), tr=G('#dededa', '#333331'), pr=G('#0a0a0a', NEON), prb=G('#0a0a0a', NEON), prc=G(NEON, '#0a0a0a'), pl=G(NEON), plc=G('#0a0a0a'), sh=G('none'),
  hb=G('#0a0a0a', NEON), hbo=G('transparent'), hsh=G('none'), hi=G('#ffffff', '#0a0a0a'), hm=G('#b0b0ab', '#3a4414'), hf=G('#242422', '#dfff80'), hrg=G('#7c7c76', '#6f8a1c'), hpr=G(NEON, '#0a0a0a'), hpc=G('#0a0a0a', NEON), hgo=G(NEON, '#0a0a0a'), hgc=G('#0a0a0a', NEON), hz=G(NEON, '#0a0a0a'), hbf=G('#2e2e2c', '#a5d420'), on=G('#ffffff'),
  sel=G('#0a0a0a', NEON), sec=G('#ffffff', '#0a0a0a'), ses=G(NEON, '#0a0a0a'),
  nb=G('#0a0a0a', NEON), nbo=G('transparent'), nsh=G('none'), ni=G('#ffffff', '#0a0a0a'), nm=G(NEON, '#3a4414'), nf=G('#242422', '#dfff80'), nrg=G('#7c7c76', '#6f8a1c'), npr=G(NEON, '#0a0a0a'), npc=G('#0a0a0a', NEON),
  wb=G('#f3f3f1', '#161616'), wi=G('#0a0a0a', '#ffffff'), wm=G('#62625f', '#a0a09c'), wf=G('#0a0a0a', NEON), wt=G('#0a0a0a', NEON), wbt=G('#0a0a0a', '#2a2a2a'), wbc=G(NEON), g1=G('#55554f', '#e4ff97'), g2=G('#0a0a0a', NEON),
  dn=G(NEON, '#2c3b0b'), dno=G('transparent', '#5f8015'), dni=G('#0a0a0a', '#ffffff'), dnm=G('#3a4414', '#cfe59a'), dnf=G('rgb(255 255 255/.55)', 'rgb(255 255 255/.12)'),
  sb=G('#f3f3f1', '#101010'), sbf=G('none'), nv=G('rgb(10 10 10/.95)', 'rgb(30 30 30/.95)'), na=G('#30302e', '#3c3c3a'), nc=G('#ffffff'), ni2=G('#b4b4af', '#b0b0ab'),
  dlg=G('#ffffff', '#111111'), feld=G('#f0f0ee', '#262626'), tost=G('#0a0a0a', '#ffffff'), tink=G('#ffffff', '#0a0a0a'), ok=G('#c9ff2e', '#0a0a0a'), **{f'a{i}': G('#0a0a0a', NEON) for i in range(1, 11)}),
 '3': dict(
  lrd=G('#080a2e'), bg=G('#e9eefc', '#05060f'), k=G('rgb(255 255 255/.58)', 'rgb(255 255 255/.085)'), k2=G('rgb(84 84 200/.09)', 'rgb(255 255 255/.12)'), bo=G('rgb(255 255 255/.92)', 'rgb(255 255 255/.16)'), **{'in': G('rgb(255 255 255/.74)', 'rgb(255 255 255/.11)')}, ink=G('#0e1230', '#ffffff'), mut=G('#40476b', '#ced4f4'), rg=G('#6c75a6', '#a3aade'),
  ac=G('#3f2eec', '#d2d7ff'), wa=G('#b00d32', '#ffc9cd'), tr=G('rgb(110 120 190/.24)', 'rgb(160 170 240/.24)'), pr=G(KEGEL), prb=G(GLASB), prc=G('#ffffff'), pl=G(KEGEL), plc=G('#ffffff'), sh=G('none'),
  b1=G('#8fbdff', 'rgb(29 60 255/.58)'), b2=G('#cbaaff', 'rgb(118 34 250/.55)'), b3=G('#98f0de', 'rgb(0 127 140/.48)'), b4=G('#ffb8de', 'rgb(192 29 125/.5)'),
  hb=G('rgb(255 255 255/.58)', 'rgb(255 255 255/.09)'), hbo=G('rgb(255 255 255/.92)', 'rgb(255 255 255/.17)'), hsh=G('0 18px 50px rgb(70 70 200/.15)', '0 18px 50px rgb(0 0 0/.3)'), hi=G('#0e1230', '#ffffff'), hm=G('#40476b', '#ced4f4'), hf=G('rgb(255 255 255/.74)', 'rgb(255 255 255/.11)'), hrg=G('#6c75a6', '#a3aade'), hpr=G(KEGEL), hpc=G('#ffffff'), hgo=G(GLASB), hgc=G('#ffffff'), hz=G('#3f2eec', '#d2d7ff'), hbf=G('rgb(110 120 190/.24)'), on=G('#f8f9ff', '#10122a'),
  sel=G(GLASB), sec=G('#ffffff'), ses=G('#ffffff'),
  nb=G('rgb(255 255 255/.7)', 'rgb(255 255 255/.12)'), nbo=G('#6a5bff', '#7d70ff'), nsh=G('0 14px 40px rgb(90 75 255/.24)', '0 14px 44px rgb(90 75 255/.34)'), ni=G('#0e1230', '#ffffff'), nm=G('#3f2eec', '#d2d7ff'), nf=G('rgb(255 255 255/.8)', 'rgb(255 255 255/.12)'), nrg=G('#6c75a6', '#a3aade'), npr=G(KEGEL), npc=G('#ffffff'),
  wb=G('rgb(255 255 255/.58)', 'rgb(255 255 255/.085)'), wi=G('#0e1230', '#ffffff'), wm=G('#40476b', '#ced4f4'), wf=G('linear-gradient(120deg,rgb(34 211 255/.78),rgb(110 96 255/.74))', 'linear-gradient(120deg,rgb(14 120 180/.85),rgb(84 66 240/.88))'), wt=G('rgb(60 170 255/.55)', 'rgb(30 105 200/.85)'), wbt=G('#ffffff'), wbc=G('#2b2bd0'), g1=G('#8fe3ff', '#4fbfff'), g2=G('#5a7bff', '#5a7bff'),
  dn=G('linear-gradient(115deg,rgb(134 244 209/.8),rgb(140 224 255/.74))', 'linear-gradient(115deg,rgb(14 148 112/.62),rgb(14 116 168/.58))'), dno=G('rgb(255 255 255/.95)', 'rgb(110 240 200/.5)'), dni=G('#0e1230', '#ffffff'), dnm=G('#234452', '#d3f8ea'), dnf=G('rgb(255 255 255/.66)', 'rgb(3 20 36/.3)'),
  li=G('rgb(84 84 200/.15)', 'rgb(255 255 255/.1)'), sb=G('rgb(255 255 255/.5)', 'rgb(255 255 255/.06)'), sbf=G('blur(24px)'), nv=G('rgb(249 250 255/.9)', 'rgb(30 32 66/.92)'), na=G('rgb(90 90 200/.14)', 'rgb(255 255 255/.15)'), nc=G('#0e1230', '#ffffff'), ni2=G('#40476b', '#ced4f4'),
  dlg=G('#eef1ff', '#14162f'), feld=G('#ffffff', '#262a52'), tost=G('#0e1230', '#ffffff'), tink=G('#ffffff', '#0e1230'), ok=G('#fff'), **{k: G(v) for k, v in BUNT.items()}),
}
NAMEN = [['1', 'Fließend', 'd1'], ['2', 'Neon', 'd2'], ['3', 'Glas', 'd3']]
SYS = "-apple-system,BlinkMacSystemFont,'SF Pro Text',system-ui,'Segoe UI',Roboto,sans-serif"
FONTS = [('E', 'iPhone', SYS, SYS, 700, 1, '-.035em'),
         ('C', 'Futuristisch', "'Space Grotesk',system-ui,sans-serif", "'Space Grotesk',system-ui,sans-serif", 600, 1.02, '-.05em'),
         ('A', 'Magazin', "'Instrument Serif',Georgia,serif", 'Outfit,system-ui,sans-serif', 400, 1.14, '-.015em'),
         ('B', 'Weich', 'Fraunces,Georgia,serif', 'Nunito,system-ui,sans-serif', 600, .95, '-.02em'),
         ('D', 'Rund', 'Quicksand,system-ui,sans-serif', 'Quicksand,system-ui,sans-serif', 700, .97, '-.025em')]
OK = lambda c: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16' fill='none' stroke='" + c.replace('#', '%23') + "' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M3.6 8.400l3 3 5.900-6.300'/%3E%3C/svg%3E\")"
STIFT = lambda c: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16' fill='none' stroke='" + c.replace('#', '%23') + "' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M10.500 2.500l3 3L5.500 13.500l-3.500.500.500-3.500z'/%3E%3C/svg%3E\")"
GRIFF = lambda c: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16' fill='" + c.replace('#', '%23') + "'%3E" + ''.join(f"%3Ccircle cx='{x}' cy='{y}' r='1.55'/%3E" for x in (5, 11) for y in (3, 8, 13)) + '%3C/svg%3E")'
def css():
    out = []
    for n, t in D.items():
        w = lambda i: ('color-scheme:light;', 'color-scheme:dark;')[i] + f'--ed:{STIFT(t["prc"][i])};--gri:{GRIFF(t["plc"][i])};' + ''.join(f'--{k}:{OK(v[i]) if k == "ok" else v[i]};' for k, v in t.items() if i == 0 or v[0] != v[1])
        out.append(f"{':root,' if n == '3' else ''}:root[data-c=\"{n}\"]{{{w(0)}}}")
        out.append(f'@media(prefers-color-scheme:dark){{:root[data-c="{n}"]:not([data-theme=light]):not([data-m=hell]){{{w(1)}}}}}')
        out.append(f':root[data-c="{n}"][data-theme=dark]:not([data-m=hell]),:root:root:root[data-c="{n}"][data-m=dunkel]{{{w(1)}}}')
    return '\n'.join(out)
def schriften():
    return '\n'.join(f"{':root,' if n == 'E' else ''}:root[data-f=\"{n}\"],[data-f=\"{n}\"]{{--fh:{h};--fb:{b};--hw:{w};--kk:{k};--ls:{ls}}}" for n, _, h, b, w, k, ls in FONTS)
if __name__ == '__main__': print(len(css()))
