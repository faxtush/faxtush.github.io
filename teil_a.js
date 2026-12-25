const $=i=>document.getElementById(i),esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const add=(d,n)=>new Date(d.getFullYear(),d.getMonth(),d.getDate()+n),p2=n=>String(n).padStart(2,'0'),ymd=d=>d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate());
const pd=s=>{const[a,b,c]=s.split('-').map(Number);return new Date(a,b-1,c)},today=()=>ymd(new Date()),isD=s=>typeof s==='string'&&/^\d{4}-\d\d-\d\d$/.test(s);
/* Datumsformate einmal anlegen und merken, das spart auf älteren Geräten viel Zeit */
const DF={},fmt=(d,o)=>{const k=JSON.stringify(o);return(DF[k]||(DF[k]=new Intl.DateTimeFormat('de-DE',o))).format(d)},monday=(d=new Date())=>add(d,-((d.getDay()+6)%7)),long=s=>fmt(pd(s),{weekday:'long',day:'numeric',month:'long'}),sh=s=>fmt(pd(s),Math.abs(pd(s)-new Date())>300*864e5?{day:'numeric',month:'short',year:'numeric'}:{day:'numeric',month:'short'});
const nice=s=>s===today()?'Heute':s===ymd(add(new Date(),1))?'Morgen':long(s);
/* Emojis: ein eigenes geht vor, sonst passt eins zum Namen */
const rx=l=>l.map(([a,...b])=>[new RegExp(a,'i'),...b]),GU=rx([['^glaub|islam','🕌'],['^sport$','🏋️‍♀️'],['stipend','🏅'],['universit|^studium','🎓'],['zukunft|karriere','🚀'],['^gesundheit','🩺'],['bezieh|familie','🫂'],['^geld|finanz','💶'],['\\bjob\\b|^arbeit','💼'],['nachfasten|fasten|ramadan','🌙'],['zum fajr|aufsteh|wecker','🌅'],['handy|bildschirm','📵'],['koran','📖'],['gebet|fajr|dhuhr|zuhr|\\basr|maghrib|ischa|isha|beten','🕌'],['\\bweg (zur|nach)|fahrrad','🚲'],['master|thesis|\\buni\\b|seminar|vorlesung|prüfung','🎓'],['frühstück','🍳'],['koch','👩‍🍳'],['mittag','🍲'],['abendessen|\\bessen','🍽️'],['gym|training|kraft','🏋️‍♀️'],['jogg|\\blauf|spazier','🏃‍♀️'],['sauna|dusch','🚿'],['pille|tablette|\\beisen|zink|vitamin|kreatin','💊'],['arzt|ärzt|attest|praxis','🩺'],['telefon|anruf|\\bcall\\b','📞'],['mail','💻'],['wochencheck|planen|termin','🗓️'],['ruhe|entspann|frei\\b','🌿'],['pause','☕'],['journal|schreib','✍️'],['seite|\\blese|buch|literatur','📚'],['wasser|trink','💧'],['gitarre|musik','🎸'],['wäsche|erledig','🧺'],['putz|aufräum','🧹'],['schlaf|bett','😴'],['einkauf','🛒'],['freund','👯‍♀️'],['wohn|haus','🏡'],['reise|urlaub|\\bflug','✈️'],['geburtstag|party','🎉'],['film|serie','🎬'],['friseur|haare','💇‍♀️'],['zahn','🦷'],['bewerbung|lebenslauf','💼'],['paket|\\bpost\\b','📮'],['antrag|behörde|papierkram|bürokratie','🧾'],['kleidung|shopping|outfit','🛍️'],['geschenk','🎁'],['idee','💡'],['katze','🐱'],['hund\\b','🐶'],['pflanze|garten','🪴'],['foto','📷'],['mama|papa|eltern','🫂']]),emo=(x,d='✨')=>x.emo||(GU.find(g=>g[0].test(x.text))||[0,d])[1],em=(x,d)=>`<em aria-hidden="true">${esc(emo(x,d))}</em>`;
const TABS={heute:'Heute',mehr:'Woche',listen:'Listen'},DE=/*DESIGNS*/,FO=/*SCHRIFTEN*/;
const HK='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.6 8.400l3 3 5.900-6.300"/></svg>';
/* Aussehen: Design, hell oder dunkel und Schrift. Gilt auf allen Geräten, der Browser merkt es sich nur für den schnellen Start */
const lk=()=>{const o=S.items.get('look')||{},e=document.documentElement.dataset,c=/^[123]$/.test(o.c)?o.c:e.c||'3';return{c,m:/^(auto|hell|dunkel)$/.test(o.m)?o.m:fresh?'auto':e.m||'auto',f:/^[A-E]$/.test(o.f)?o.f:e.f||'E',g:o.g>=80&&o.g<=150?+o.g:fresh||!+e.g?100:+e.g}};
function look(){const l=lk(),e=document.documentElement.dataset;for(const k of['c','m','f','g'])if(e[k]!==String(l[k]))e[k]=l[k];if(!rg){gross(l.g);$('lkg').value=l.g}if(EIGEN){const c=getComputedStyle(document.documentElement).backgroundColor;if(c!==look.c){look.c=c;document.querySelectorAll('meta[name=theme-color]').forEach(m=>m.content=c)}}try{localStorage.setItem('project-you-look',JSON.stringify(l))}catch(x){}
 paint($('lkd'),DE.map(([k,n,d])=>`<button data-a="lc" data-c="${k}" aria-pressed="${k===l.c}"><i class="${d}"></i>${n}</button>`).join(''));
 seg($('lkm'),'lm',[['auto','Automatisch'],['hell','Hell'],['dunkel','Dunkel']],l.m);
 paint($('lkf'),FO.map(([k,n])=>`<button data-a="lf" data-f="${k}" aria-pressed="${k===l.f}"><b>Montag</b><small>${n}</small></button>`).join(''))}
/* Schriftgröße in Prozent. Sehr große Zahlen wachsen nur halb mit, damit sie in ihre Kachel passen */
function gross(g){const s=document.documentElement.style;s.setProperty('--z',g/100);document.documentElement.dataset.gr=g>=120?'1':'';s.setProperty('--zz',1+(g/100-1)*.45);$('lkg').style.setProperty('--v',1+(g-80)/70*9);$('lkgo').textContent=g+' %'}
function setLook(p){const v={...lk(),...p};S.items.has('look')?upd('look',v):put({type:'set',...v},'look');draw()}
/* Auswahl für eigene Emojis. EV: wenn zwei Listen sonst gleich aussähen */
const EG=[['Gefühle','😭 😢 🥺 😔 🙁 😕 😣 😩 😤 😡 😰 🤯 😵‍💫 🤒 🥱 😴 😶 😐 😑 🫠 🥲 😌 🙂 😊 😄 😁 😂 🥰 🤩 😎 🥳 😇 🫶 💪'],['Alltag','📌 📍 🗓️ ⏰ ✅ ⭐ ✨ 🔥 💡 🎯 📝 📎 🗂️ 📋 📁 📦 🔖 🔔 💬 📞 💌 📧'],['Uni und Arbeit','🎓 📚 📖 ✍️ 💻 🧠 🔬 📊 📈 👩‍🎓 👩‍💻 💼 🏛️ 🏅'],['Geld und Papiere','💶 💰 🏦 🧾 💳 🪪 📑 📮'],['Gesundheit','🩺 💊 🏥 🦷 👁️ 🧘‍♀️ 😴 🌙 💧'],['Ich','🧴 💄 💅 🚿 🛁 👗 👟 👜 💇‍♀️ 🌸'],['Essen','🍳 ☕ 🍵 🥗 🍲 🍽️ 🥐 🍎 🍓 🍕 🍫 👩‍🍳'],['Sport','🏋️‍♀️ 🏃‍♀️ 🚲 🏀 🤸‍♀️ 🏊‍♀️ 🧖‍♀️ 🥾'],['Zuhause','🏡 🧹 🧺 🧽 🗑️ ♻️ 🛒 🛍️ 🪴 🛏️ 🔧 🔑'],['Glaube','🕌 📿 🤲 🕋 ☪️ 🌅'],['Freizeit','🎸 🎧 🎬 📺 🎮 ✈️ 🧳 🏖️ 🎉 🎁 📷 🎨 🧶'],['Menschen und Tiere','🫂 👯‍♀️ 👨‍👩‍👧 👶 🤝 🐱 🐶 🦋'],['Natur und Farben','🌿 🌻 ☀️ 🌈 🌊 🍂 ❄️ 🔴 🟠 🟡 🟢 🔵 🟣 ⚫ ⚪']],EV=['📌','🗂️','📎','🔖','🧩','📁','🌟','🎈'];
const eins=s=>[...new Intl.Segmenter('de',{granularity:'grapheme'}).segment(s)].map(x=>x.segment).filter(x=>/\p{Extended_Pictographic}|\p{Regional_Indicator}|\u20E3/u.test(x)).pop()||'';
/* Listen: Namen kommen aus den Aufgaben und aus dem Eintrag „listen“, dort steht auch das eigene Emoji. Ohne eigenes bekommt jede ein anderes */
const LD=()=>((S.items.get('listen')||{}).a||[]).filter(x=>x&&typeof x.n==='string'),setListen=a=>{S.items.has('listen')?upd('listen',{a}):put({type:'set',a},'listen')};
function listen(){const a=LD(),gz=all('goal'),n=[...new Set([...a.map(x=>x.n),...all('task').map(x=>x.list||''),...gz.map(gL)])].filter(Boolean).sort((x,y)=>x.localeCompare(y,'de')),weg=new Set(a.map(x=>x.e).filter(Boolean)),m=new Map();for(const l of[...n,'']){const o=a.find(x=>x.n===l),g=gz.find(g=>g.text===l&&gL(g)===l);let e=g&&g.emo||o&&o.e;if(!e){e=l?emo({text:l},''):'📋';if(!e||weg.has(e))e=EV.find(x=>!weg.has(x))||'📋';weg.add(e)}m.set(l,e)}return m}
const chips=(act,sel)=>`<span class="chs" role="group" aria-label="Liste">${[...listen()].filter(([l])=>!kreisL(l)).map(([l,e])=>`<button type="button" class="chp" data-a="${act}" data-l="${esc(l)}" aria-pressed="${l===sel}"><em aria-hidden="true">${e}</em>${esc(lN(l)||'Sonstiges')}</button>`).join('')}<button type="button" class="chp plu" data-a="lneu" data-von="${act}">Neue Liste</button></span>`;
const MN=['mies','naja','okay','gut','super'],ME=['😢','🙁','😐','🙂','😄'],/* Eigene Emojis und Wörter für die Stimmung stehen im Eintrag „stimmung“ */mE=()=>{const o=(S.items.get('stimmung')||{}).e||[];return ME.map((x,i)=>o[i]||x)},mN=()=>{const o=(S.items.get('stimmung')||{}).n||[];return MN.map((x,i)=>o[i]||x)},WD=['Mo','Di','Mi','Do','Fr','Sa','So'];
let rg=false;
/* Journal: eine Frage am Tag, reihum. Mit den 14 Vorschlägen dauert eine Runde zwei Wochen und jede Frage bleibt auf ihrem Wochentag. Eigene stehen im Eintrag „fragen“ (l), ausgesucht wird mit q am Tag */
const FRA=[['Was ist dir diese Woche wichtig?','Worauf freust du dich?'],['Was hat dir heute gutgetan?','Was hat dich zum Lachen gebracht?'],['Was hat dich heute Kraft gekostet?','Was darf morgen leichter sein?'],['Worauf bist du heute stolz?','Was hast du heute gelernt?'],['Wofür bist du heute dankbar?','Was hat deinem Glauben heute gutgetan?'],['Was hast du heute nur für dich gemacht?','Wer hat dir heute gutgetan?'],['Was war diese Woche schön?','Was nimmst du in die neue Woche mit?']],
 FP=()=>{const o=S.items.get('fragen')||{};return Array.isArray(o.l)&&o.l.length?o.l:[...new Set([0,1].flatMap(k=>FRA.map((f,i)=>{const x=(o.a||{})[i];return Array.isArray(x)&&x.length?x[k]:f[k]})).filter(Boolean))]},
 /* Was in den letzten sechs Tagen schon dran war, kommt nicht gleich noch einmal */
 frA=d=>{const l=FP(),n=l.length,i=Math.round((pd(d)-pd('2024-01-01'))/864e5),x=k=>l[((i+k)%n+n)%n],war=new Set([1,2,3,4,5,6].map(k=>day(ymd(add(pd(d),-k))).q));return x([0,7,...l.keys()].find(k=>!war.has(x(k)))||0)},
 frag=d=>{const D=day(d);return[D.q||frA(d),D.qb||'']};
/* Emojis nur, wenn man selbst eins davor schreibt */
const EM=/^((?:\p{Extended_Pictographic}|\p{Regional_Indicator})(?:\uFE0F|\u200D\p{Extended_Pictographic}|\p{Emoji_Modifier}|\p{Regional_Indicator})*)\s*/u;
const EIGEN=!!(window.claude&&claude.eigen);
const tx=s=>esc(s).replace(/(\d) (Min|Std|g|l|ml)\b/g,'$1&nbsp;$2');
const nm=x=>esc((x.emo?x.emo+' ':'')+x.text),cutE=t=>{const m=t.match(EM);return m&&t.length>m[0].length?{emo:m[1],text:t.slice(m[0].length)}:{emo:null,text:t}};

const S={items:new Map,days:new Map},raw={items:null,days:null},known=new Set,pend={},que={};
let MZ=null,AO={},tab='heute',pid=null,dayAll=false,mt='tag',lt='geplant',oT=null,op=null,vd=null,wpd=(new Date().getDay()+6)%7,wk=0,mo=0,drafts={},col=null,fresh=false,ask=null,ed=null,et=null,prev=[],jt=null,busy=false,cur=today(),ready=false,wo=0,just={},vor={},ee=null,el='',EP=null,lie=null,dk=null,dks={},inst='';
const un={},fa={},told=new Set;
const deep=(a,b)=>{const o={...a};for(const k in b)o[k]=b[k]&&typeof b[k]==='object'&&!Array.isArray(b[k])?deep(o[k]||{},b[k]):b[k];return o};
const all=t=>[...S.items.values()].filter(x=>x.type===t).sort((a,b)=>(a.at||0)-(b.at||0)),day=(d=today())=>S.days.get(d)||{},V=()=>vd||today(),dOf=b=>{const c=b.closest('[data-tag]');return c?c.dataset.tag:today()};
/* „Listen“ und „Leben“ zeigen dieselben Punkte. Schritte und Zeitplan stehen beim Bereich, ihre id ist der Weg dorthin, z. B. „ziel1|phases|0|steps|2“.
   gL: Liste, in die sie gehören. gLs: alle Listen eines Bereichs. kt: kurzer Name innerhalb der eigenen Liste */
const gL=g=>g.sub||(g.lists||[])[0]||g.text,gLs=g=>[...new Set([gL(g),...(g.lists||[])])],kreisL=l=>all('goal').find(g=>g.compact&&gL(g)===l),
 /* Die erste Liste eines Bereichs heißt auf seiner Seite immer „To-dos“ (oder wie in kt steht), egal wie sie unter „Listen“ heißt. So sieht jeder Bereich gleich aus */
 TD=/^to[- ]?do('?s)?([- ]?liste?)?$/i,kT=g=>g.kt||'To-dos',lN=l=>{const g=TD.test(l||'')&&all('goal').find(g=>!g.parent&&gL(g)===l);return g?g.text:l},
 pkt=(g,s,w,f)=>({id:g.id+'|'+w,type:'task',g:g.id,ph:f,text:g.compact?g.text+': '+s.t:s.t,kt:s.t,emo:s.emo||null,done:!!s.d,doneAt:typeof s.d==='string'?s.d:null,date:s.date||null,zeit:s.zeit||null,urgent:!!s.urgent,note:s.note||null,steps:s.steps||[],list:gL(g),at:g.at}),
 punkte=g=>[...(g.steps||[]).map((s,n)=>pkt(g,s,'steps|'+n)),...(g.phases||[]).flatMap((f,p)=>(f.steps||[]).map((s,n)=>pkt(g,s,`phases|${p}|steps|${n}`,p)))],
 aufg=()=>[...all('task'),...all('goal').flatMap(punkte)],
 hole=id=>{if(!id||!id.includes('|'))return S.items.get(id);const[g,...r]=id.split('|'),o=S.items.get(g);let s=o;for(const q of r)s=s&&s[q];return s&&pkt(o,s,r.join('|'),r[0]==='phases'?+r[1]:undefined)};
/* Änderungen an so einem Punkt landen beim Bereich */
function updP(id,p){zAend(id,(o,k)=>{if(!o[k])return;const s={...o[k]};for(const f of['date','zeit','urgent','note','steps','emo'])if(f in p){if(!p[f]||(Array.isArray(p[f])&&!p[f].length))delete s[f];else s[f]=p[f]}if('text'in p)s.t=p.text;if('done'in p)s.d=p.done?p.doneAt||today():null;o[k]=s})}
/* Speichern */
/* Der Hinweis unten muss im offenen Fenster liegen, sonst ist „Rückgängig“ dort nicht antippbar */
function heim(){const t=$('toast'),f=document.activeElement&&document.activeElement.closest('dialog[open]'),z=f||[...document.querySelectorAll('dialog[open]')].pop()||document.body;if(t.parentNode!==z){try{t.hidePopover()}catch{}z.append(t)}if(t.hidden||!t.showPopover)return;try{t.hidePopover()}catch{}try{t.showPopover()}catch{}}
document.addEventListener('close',()=>{if(!$('toast').hidden)heim()},true);
function toast(t,u){$('tt').textContent=t;$('tu').hidden=!u;$('tu').onclick=()=>{$('toast').hidden=true;u&&u()};$('toast').hidden=false;heim();clearTimeout(toast.t);toast.t=setTimeout(()=>$('toast').hidden=true,u?7000:4000)}
function push(c,id,fn){if(!col)return;const k=c+id;pend[k]=(pend[k]||0)+1;const run=()=>fn(col[c].doc(id));
 que[k]=(que[k]||Promise.resolve()).then(()=>run().catch(e=>e&&e.code==='unavailable'?new Promise(r=>setTimeout(r,900+Math.random()*600)).then(run):Promise.reject(e))).then(()=>{},e=>toast(e&&e.code==='quota_exceeded'?'Der Speicher ist voll. Lösch bitte Altes.':'Das wurde nicht gespeichert. Versuch es noch mal.')).then(()=>{if(!--pend[k])setTimeout(()=>{if(!pend[k]&&raw[c]){merge(c);draw()}},60)})}
function put(d,id='i'+Date.now().toString(36)+Math.random().toString(36).slice(2,7)){d={at:Date.now(),...d};S.items.set(id,{...d,id});push('items',id,r=>r.set(d));return id}
function upd(id,p){if(id.includes('|'))return updP(id,p);const o=S.items.get(id);if(!o)return;S.items.set(id,{...o,...p});push('items',id,r=>r.update(p));draw()}
function del(id){if(id.includes('|')){A.zweg({dataset:{w:id}});return}const o=S.items.get(id);if(!o)return;S.items.delete(id);push('items',id,r=>r.delete());draw();const{id:_,...d}=o;toast('Gelöscht.',()=>{put(d,id);draw()})}
function setDay(id,p){if(col&&!fresh&&!known.has(id)){toast('Moment, deine Daten laden noch.');return false}S.days.set(id,deep(S.days.get(id)||{},p));push('days',id,r=>known.has(id)?r.update(p):r.set({...S.days.get(id)}).then(()=>{known.add(id)}));draw();return true}
function merge(c){const n=new Map;for(const[id,v]of raw[c])if(!pend[c+id])n.set(id,v);for(const[id,v]of S[c])if(pend[c+id])n.set(id,v);S[c]=n}


/* Bausteine */
function paint(el,h){if(el._h===h)return;const a=document.activeElement,k=el.contains(a)&&a.id?[a.id,a.selectionStart,a.selectionEnd]:null;
 /* Nur ein Haken anders: Knöpfe bleiben stehen, damit der Haken sich bewegen kann */
 const t=document.createElement('template');t.innerHTML=h;const x=t.content.childNodes,o=el.childNodes,gl=(m,n)=>m.nodeType===n.nodeType&&m.nodeName===n.nodeName&&m.childNodes.length===n.childNodes.length&&(m.nodeType!==1||m.id===n.id)&&[...m.childNodes].every((c,i)=>gl(c,n.childNodes[i]));
 if(el._h!==undefined&&x.length===o.length&&[...x].every((n,i)=>gl(o[i],n))){const zu=(m,n)=>{if(m.nodeType===3){if(m.data!==n.data)m.data=n.data;return}if(m.nodeType!==1)return;for(const q of[...m.attributes])if(q.name!=='open'&&!n.hasAttribute(q.name))m.removeAttribute(q.name);for(const q of n.attributes)if(m.getAttribute(q.name)!==q.value)m.setAttribute(q.name,q.value);if(m!==a&&(m.type==='range'||m.dataset.zf))m.value=n.nodeName==='TEXTAREA'?n.value:n.getAttribute('value');[...m.childNodes].forEach((c,i)=>zu(c,n.childNodes[i]))};[...o].forEach((m,i)=>zu(m,x[i]));el._h=h;return}
 el._h=h;el.innerHTML=h;el.querySelectorAll('[data-d]').forEach(i=>{if(drafts[i.id])i.value=drafts[i.id]});if(k&&$(k[0])){$(k[0]).focus({preventScroll:true});try{$(k[0]).setSelectionRange(k[1],k[2])}catch{}}}
const ck=(act,id,on,l,x='',k='')=>`<button class="ck${k}" data-a="${act}" data-id="${esc(id)}" aria-pressed="${!!on}" aria-label="${esc(l)} abhaken"${x}><i>${HK}</i></button>`,seg=(el,act,o,v)=>paint(el,o.map(([k,l])=>`<button data-a="${act}" data-k="${k}" aria-pressed="${k===v}">${l}</button>`).join(''));
/* Unterpunkt: das ganze Feld ist der Knopf. „Session 1 (50 Min)“ wird zu Name und Länge */
const tl=t=>{const m=/^(.+?)\s*\((\d+ (?:Min|Std))\)$/.exec(t);return m?`${esc(m[1])}<em>${m[2].replace(' ','&nbsp;')}</em>`:tx(t)},ch=(act,id,n,t,on,x='')=>`<button class="ch" data-a="${act}" data-id="${esc(id)}" data-n="${n}" aria-pressed="${!!on}" title="${esc(t)}"${x}><i>${HK}</i><span>${tl(t)}</span></button>`;
const sub=(a,id,act,x='')=>a.length?`<div class="su${a.length>3||a.some(s=>s.t.length>21)?' lg':''}" style="--n:${Math.min(3,a.length)}">${a.map((s,n)=>ch(act,id,n,s.t,s.d,x)).join('')}</div>`:'';
const fz=(b,x='')=>`<li class="f${x}">${b}</li>`,ste=(act,id,n,t,on,x='',m='')=>fz(`<div class="fz">${ck(act,id,on,t,` data-n="${n}"${x}`)}<span class="tx" style="min-height:0">${tx(t)}</span>${m}</div>`,on?' done':'');
const acc=(g,k,t,c,b)=>{const o=AO[g]===k;return`<div class="ac${o?' open':''}"><button class="ah" data-a="acc" data-g="${esc(g)}" data-k="${esc(k)}" aria-expanded="${o}"><span>${t}</span><span class="ct">${c}</span></button><div class="ab">${o?b():''}</div></div>`};
/* Knopf zum Einplanen: ein kleiner Kalender, danach steht dort der Tag */
const KAL='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="5.500" width="16" height="14.500" rx="4"/><path d="M4 10.500h16M8.500 3.500v3.500M15.500 3.500v3.500"/></svg>',
 kd=s=>s===today()?'Heute':s===ymd(add(new Date(),1))?'Morgen':sh(s),
 pb=x=>`<button class="pb${x.date?' an':''}${x.date&&x.date<today()?' zu':''}" data-a="when" data-id="${esc(x.id)}" aria-label="${esc(x.kt||x.text)}: ${x.date?esc(nice(x.date))+(x.zeit?' um '+esc(x.zeit):'')+', verschieben':'einplanen'}">${x.date?esc(kd(x.date))+(x.zeit?`<small>${esc(x.zeit)}</small>`:''):KAL}</button>`,
 nk=x=>esc((x.emo?x.emo+' ':'')+(x.kt||x.text));
const tr=(x,o={})=>{const s=x.steps||[],k=s.filter(a=>a.d).length,op=oT===x.id&&!x.done,wo=[x.zeit&&!o.pl&&esc(x.zeit)+' Uhr',x.wdh&&WDH[x.wdh],o.l&&x.list&&!(x.g&&S.items.get(x.g).compact)?esc(lN(x.list)):''].filter(Boolean).join(', ');return fz(`<div class="fz">${ck('tick',x.id,x.done,x.text)}<button class="tx" data-a="${x.type==='shop'?'edit':'topen'}" data-id="${esc(x.id)}" aria-expanded="${op}">${o.pl?nk(x):nm(x)}${x.done?'':[x.urgent&&'<small class="urg">Dringend</small>',o.date&&x.date&&(x.date<today()?`<small class="urg">offen seit ${esc(sh(x.date))}</small>`:`<small>${esc(nice(x.date))}</small>`),wo&&`<small>${wo}</small>`,s.length&&!op&&`<small>${k} von ${s.length}</small>`].filter(Boolean).join('')}</button>${o.pl&&!x.done?pb(x):''}</div>${op?(x.note?`<p class="nt">${esc(x.note)}</p>`:'')+sub(s,x.id,'step')+`<div class="row act"><button class="txt" data-a="when" data-id="${esc(x.id)}">${x.date?'Verschieben':'Einplanen'}</button><button class="txt" data-a="edit" data-id="${esc(x.id)}" style="padding:0 8px">Ändern</button></div>`:''}`,x.done?' done':'')};
const ul=(a,o)=>`<ul class="fl">${a.map(x=>tr(x,o)).join('')}</ul>`,nz=(a,b)=>(a||'~')<(b||'~')?-1:(a||'~')>(b||'~')?1:0,srt=a=>a.sort((x,y)=>!!x.done-!!y.done||!!y.urgent-!!x.urgent||nz(x.zeit,y.zeit)),srtL=a=>a.sort((x,y)=>!!y.urgent-!!x.urgent||nz(x.date,y.date)||nz(x.zeit,y.zeit)),leerT=t=>`<p class="mut" style="padding:12px 4px 4px">${t}</p>`;
const runs=(b,d)=>(b.days||[]).includes((pd(d).getDay()+6)%7)&&!(b.from&&d<b.from)&&!(b.until&&d>b.until)&&!(b.every===2&&b.from&&Math.round((monday(pd(d))-monday(pd(b.from)))/6048e5)%2);
const byT=(a,b)=>(a.start||'')<(b.start||'')?-1:(a.start||'')>(b.start||'')?1:0,planAll=d=>all('block').filter(b=>runs(b,d)).sort(byT),plan=d=>planAll(d).filter(b=>!(day(d).sk||{})[b.id]),isPin=b=>b.pin||!b.start;
const ratio=d=>{const p=day(d).p||{};if(day(d).kl){const a=pins(d),k=KS(),q=day(d).ks||{};return[a.filter(b=>p[b.id]).length+k.filter((_,i)=>q[i]).length,a.length+k.length]}const a=plan(d),t=aufg().filter(x=>x.date===d);return[a.filter(b=>p[b.id]).length+t.filter(x=>x.done).length,a.length+t.length]};
/* Die Reihenfolge der Bereiche (Feld „ber“) gilt überall: im Menü, im Lebensrad und bei den Bereichen im Überblick */
const ARn=()=>all('goal').filter(g=>!g.parent),AR=()=>{const o=String((S.items.get('kacheln')||{}).ber||'').split(',').filter(Boolean),r=o.length?o:folge('leben');if(!r)return ARn();const p=g=>{const i=r.indexOf(g.id);return i<0?1e6:i};return ARn().sort((a,b)=>p(a)-p(b))},
 setBer=l=>{const ber=l.join();S.items.has('kacheln')?upd('kacheln',{ber}):put({type:'set',ber},'kacheln')},KI=x=>all('goal').filter(g=>g.parent===x.id),hue=g=>`var(--a${g.k>0&&g.k<11?g.k:Math.max(0,ARn().indexOf(g))%10+1})`,arO=id=>{const g=id&&S.items.get(id);return g&&g.type==='goal'?g:null},bh=b=>{const g=arO(b.goal);return g?hue(g):''};
const phNow=g=>(g.phases||[]).findIndex(f=>f.to>=today()),
 /* Spätere Abschnitte im Zeitplan sind noch nicht dran */
 spaet=x=>{if(x.ph===undefined||x.date||x.done)return false;const n=phNow(S.items.get(x.g));return n>=0&&x.ph>n},dran=x=>!x.done&&!spaet(x),
 /* Aufgaben eines Tages, heute samt Liegengebliebenem */
 aufD=d=>{const T=today(),kl=day(d).kl;return srt(aufg().filter(x=>(x.date===d||(d<T&&x.done&&x.doneAt===d)||(d===T&&!x.done&&x.date&&x.date<T))&&(!kl||x.urgent||x.done)))},phLine=b=>{const g=b.goal&&S.items.get(b.goal),f=g&&g.phases&&g.phases[phNow(g)];return f?`<button class="ph" data-a="togoal" data-id="${esc(b.goal)}">${f.from<=today()?'':'Ab '+sh(f.from)+': '}${esc(f.t)}</button>`:''};
/* Wasser in Millilitern; w sind alte Einträge zu 250 ml */
const ml=v=>v.ml!==undefined&&v.ml!==null?v.ml:(v.w||0)*250,li=n=>(n/1000).toLocaleString('de-DE',{maximumFractionDigits:2});
/* Stimmung 1 bis 5; e sind alte Einträge */
const mv=v=>v.stim||v.e||0;
const hOn=(h,d)=>{const v=S.days.get(d)||{};return h.auto==='journal'?!!(v.q1||v.q2||v.note):h.auto==='water'?ml(v)>=(h.ml||2000):h.auto==='block'?h.blocks.some(b=>(v.p||{})[b])||!!(v.h&&v.h[h.id]):h.auto==='step'?!!((v.s||{})[h.block]||{})[h.n]:!!(v.h&&v.h[h.id])},hDays=(h,a,b)=>[...S.days.keys()].filter(d=>isD(d)&&d>=a&&d<=b&&hOn(h,d)).length;
const mins=t=>{const[a,b]=t.split(':').map(Number);return a*60+b},clk=m=>m>=60?Math.floor(m/60)+':'+p2(m%60):String(m);
/* Gebetszeiten zum gespeicherten Ort */
/*GEBETE*/
const uhr=m=>p2(Math.floor((m+1440)%1440/60))+':'+p2(((m%60)+60)%60),dauer=m=>m<1?'jetzt':m<60?`in\u00a0${m}\u00a0Min`:`in ${Math.floor(m/60)}\u00a0Std${m%60?` ${m%60}\u00a0Min`:''}`;
const gn=t=>({faj:0,fad:0,dhu:1,zuh:1,duh:1,asr:2,mag:3,isc:4,ish:4})[t.trim().slice(0,3).toLowerCase()],GB=()=>all('block').find(b=>isPin(b)&&(b.steps||[]).some(t=>gn(t)!==undefined));
const gzt=d=>{const o=S.items.get('gebet');if(!o||typeof o.la!=='number'||typeof o.lo!=='number'||!GB())return null;const z=gebete(d,o.la,o.lo);return z.some(isNaN)?null:z},gName=i=>{const b=GB();return b&&b.steps.find(t=>gn(t)===i)||['Fajr','Dhuhr','Asr','Maghrib','Ischa'][i]};
function nGeb(){const z=gzt(today());if(!z)return null;const n=new Date(),m=n.getHours()*60+n.getMinutes(),i=z.slice(0,5).findIndex(x=>x>m);if(i>=0)return{i,t:z[i],in:z[i]-m};const y=gzt(ymd(add(n,1)));return y&&{i:0,t:y[0],in:y[0]+1440-m,mo:1}}
/*ORTSLISTE*/
/* Kleiner Tag: nur das Nötigste, für Tage, an denen wenig geht */
const KS=()=>{const k=S.items.get('klein');return k&&(k.steps||[]).length?k.steps:['Eine einzige Sache (25 Min)','Etwas Richtiges essen']},pins=d=>plan(d).filter(b=>isPin(b)&&(b.steps||[]).length<2);
/* Fokus-Timer: Start und Länge stehen beim Tag, darum läuft er auf allen Geräten gleich */
const minT=t=>{const m=/(\d{1,3})\s*min/i.exec(t||'');return m?+m[1]:0},pauT=t=>{const m=/(\d{1,2})\s*min\w*\s*pause/i.exec(t||'');return m?+m[1]:0},ohneM=t=>t.replace(/\s*\(\s*\d{1,3}\s*min\w*\s*\)/i,'').trim();
const foL=i=>{if(i==='klein')return{t:'Kleiner Tag',s:KS(),d:day().ks||{},n:''};const b=S.items.get(i);return b&&b.type==='block'?{t:b.text,s:b.steps||[],d:(day().s||{})[i]||{},n:b.note,h:bh(b)}:null},foN=i=>{const L=foL(i);return L?L.s.findIndex((t,n)=>!L.d[n]&&minT(t)):-1};
function foc(){const f=day().fo,L=f&&f.t&&foL(f.b);if(!L||!L.s[f.n])return null;const n=Date.now(),e=f.t+f.m*6e4,q=e+(f.pm||0)*6e4,nx=foN(f.b);return{f,L,nx,ph:n<e?1:nx<0?0:n<q?2:n<q+18e5?3:0,r:n<e?e-n:q-n,tot:(n<e?f.m:f.pm)*6e4}}
const foK=(f,L)=>f.b==='klein'?{ks:{[f.n]:true}}:{s:{[f.b]:{[f.n]:true}},...(L.s.every((_,k)=>k===+f.n||L.d[k])?{p:{[f.b]:true}}:{})};
let AC=null,foP=0;function ton(){if(!AC)return;try{[523,659,784].forEach((h,i)=>{const o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime+i*.28;o.frequency.value=h;o.connect(g);g.connect(AC.destination);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.25,t+.03);g.gain.exponentialRampToValueAtTime(.001,t+.9);o.start(t);o.stop(t+1)})}catch{}}
const foU=r=>{const s=Math.ceil(r/1000);return Math.floor(s/60)+':'+p2(s%60)},foR=x=>orb(foU(x.r),x.ph===1?'Fokus':'Pause',Math.min(1,x.r/x.tot));
function foTick(){const f=day().fo;if(!f||!f.t){foP=0;return}const L=foL(f.b);
 if(L&&!f.d&&Date.now()>=f.t+f.m*6e4)setDay(today(),{fo:{d:1},...foK(f,L)});
 const x=foc(),p=x?x.ph:0;if(p!==foP){const o=foP;foP=p;if(o===1||(o===2&&p===3)){ton();if(o===1)toast('Zeit ist um. Gut gemacht.');if(dk&&dks.notifications==='granted')dk.notification.show({body:o===1?'Deine Fokuszeit ist um.':'Die Pause ist vorbei.'}).catch(()=>{})}draw()}else if(x&&p<3&&tab==='heute')foR(x)}
setInterval(foTick,1000);
