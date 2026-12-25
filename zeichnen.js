/* Zeichnen */
/* iPhone: Kacheln zu zweit. iPad: zwei Spalten, Mac: drei */
const mq=matchMedia('(min-width:700px) and (max-width:1379px)'),hy=matchMedia('(max-width:699px)'),mb=matchMedia('(min-width:1000px)'),m3=matchMedia('(min-width:1256px)');
for(const q of[mq,hy,mb,m3])q.addEventListener('change',()=>{if(OM)A.ord();else draw()});
const isT=()=>tab==='ziel'&&pid&&S.items.get(pid),btn=(c,a,l,x='')=>`<button class="${c}" data-a="${a}"${x}>${l}</button>`,uhrz=()=>{const n=new Date();return p2(n.getHours())+':'+p2(n.getMinutes())};

/* Reihenfolge der Kacheln auf „Heute“, je Gerätegröße eine eigene: „|“ trennt die Spalten, hinter „~“ stehen die ausgeblendeten */
const KN={mood:'Stimmung',now:'Jetzt',was:'Wasser',proj:'Großes Projekt',tab:'Nicht vergessen',task:'Aufgaben',geb:'Gebete',rout:'Routinen',jrn:'Journal'},
 KE={mood:'🙂',now:'⏱️',was:'💧',proj:'🎓',tab:'💊',task:'✅',geb:'🕌',rout:'🔁',jrn:'📓'},
 KV={h:'mood,now,was,geb,tab,task,proj,rout,jrn',t:'mood,now,was,proj,tab,rout|task,geb,jrn',m:'mood,now,was,proj|task,tab,jrn|geb,rout'},
 gk=()=>hy.matches?'h':mq.matches?'t':'m',/* Verschieben geht überall außer im Wochenplan. ORT: wo die Kacheln einer Seite liegen, BX: Rahmen, SP: Spalten, LA: Ausgeblendetes, kK: Name einer Kachel */
 aufH=()=>tab==='heute',ORT=()=>({ziel:'zp',ziele:'goals',listen:'l-kol'})[tab]||(mt==='rout'?'habs':'rec'),kannOM=()=>['heute','ziel','ziele','listen'].includes(tab)||tab==='mehr'&&(mt==='rout'||mt==='rueck'),BX=()=>aufH()?$('dash'):$(ORT()).querySelector('.zg'),
 SP=()=>aufH()?['A','B','C'].map(k=>document.querySelector('.col'+k)):[...BX().children],SZ=()=>aufH()?({h:1,t:2,m:3})[gk()]:SP().length,
 LA=()=>aufH()?$('lager'):BX().parentNode.querySelector('.lag'),kK=e=>e.dataset.k||e.id.slice(2),kEl=k=>aufH()?$('w-'+k):[...SP(),LA()].flatMap(c=>[...c.children]).find(e=>e.dataset.k===k),kN=e=>e.dataset.n||KN[kK(e)]||'Kachel',
 /* Listen, Routinen und Rückblick: am iPhone eine Spalte, sonst zwei oder drei. Jede Spaltenzahl hat ihre eigene Reihenfolge */
 nS=()=>hy.matches?1:m3.matches?3:2,nK=()=>['','h','t','m'][nS()],kF=()=>aufH()?gk():tab==='ziel'?gk()+'_'+pid:tab==='ziele'?gk()+'_leben':nK()+'_'+(tab==='listen'?'listen':mt),
 /* Selbst gewählte Reihenfolge als eine Zeile, von links nach rechts gelesen. Hat dieses Gerät noch keine, zählt die eines anderen */
 folge=n=>{const K=S.items.get('kacheln')||{},s=[nK(),'m','t','h'].map(k=>K[k+'_'+n]).find(Boolean);if(!s)return null;const c=s.split('~')[0].split('|').map(x=>x.split(',')),r=[];for(let i=0;i<Math.max(...c.map(q=>q.length));i++)for(const q of c)if(q[i])r.push(q[i]);return r},
 geordnet=(a,n,f)=>{const o=folge(n);if(!o)return a;const p=x=>{const i=o.indexOf(f(x));return i<0?1e6:i};return a.map((x,i)=>[p(x),i,x]).sort((x,y)=>x[0]-y[0]||x[1]-y[1]).map(x=>x[2])},
 habO=()=>geordnet(all('habit'),'rout',h=>h.id),reihum=(a,n=nS())=>{const sp=[...Array(Math.min(n,Math.max(1,a.length)))].map(()=>[]);a.forEach((x,i)=>sp[i%sp.length].push(x));return sp};
let OM=false,omF='',Z=null,bea=false,zNeu=false;
function ordnung(){const k=gk(),n=SZ(),e=(S.items.get('kacheln')||{})[k],[a,w='']=String(e||KV[k]).split('~'),da=new Set,li=s=>s.split(',').filter(x=>KN[x]&&!da.has(x)&&da.add(x)),c=a.split('|').map(li),aus=li(w);
 while(c.length<n)c.push([]);if(c.length>n)c.splice(n-1,9,c.slice(n-1).flat());
 for(const x of KV[k].split(/[,|]/))if(!da.has(x))c[n-1].push(x);return{c,aus,e:!!e}}
/* Spalten aus [Name, Kachel, Titel] in der gespeicherten Reihenfolge. Neues kommt dorthin, wo es von Haus aus steht */
function gelegt(sp,mehr=''){const e=(S.items.get('kacheln')||{})[kF()],n=sp.length,m=new Map(sp.flat().map(x=>[x[0],x])),da=new Set,li=s=>s.split(',').filter(k=>m.has(k)&&!da.has(k)&&da.add(k)).map(k=>m.get(k));let c=sp,aus=[];
 if(e){const[a,w='']=String(e).split('~');c=a.split('|').map(li);aus=li(w);while(c.length<n)c.push([]);if(c.length>n)c.splice(n-1,9,c.slice(n-1).flat());sp.forEach((q,i)=>q.forEach(x=>{if(!da.has(x[0]))c[i].push(x)}))}
 if(!OM)c=c.filter(q=>q.length);const h=([k,h,t])=>h.replace('<div ',`<div data-k="${esc(k)}" data-n="${esc(t)}" `);omF=OM?kF():'';
 return`<div class="zg" style="--n:${Math.max(1,c.length)}">${c.map(q=>`<div class="kol">${q.map(h).join('')}</div>`).join('')}</div>`+(OM?`<div class="lag" hidden>${aus.map(h).join('')}</div>`:'')+`<p class="einst">${mehr}<button class="soft" data-a="ord">Kacheln verschieben</button></p>`}
/* Tabletten sind dran: Am iPhone rückt die Kachel unter „Jetzt“, solange man nichts selbst angeordnet hat */
function place(due){if(OM)return;const o=ordnung(),c=o.c;if(due&&!o.e&&hy.matches){const a=c[0];a.splice(a.indexOf('tab'),1);a.splice(a.indexOf('now')+1,0,'tab')}
 const s=JSON.stringify([gk(),c,o.aus]);if(s===place.s)return;place.s=s;const sp=SP();c.forEach((a,i)=>a.forEach(x=>sp[i].append($('w-'+x))));o.aus.forEach(x=>$('lager').append($('w-'+x)))}
/* Halbe Kacheln stehen zu zweit. Wer keinen Partner hat, wird breit. Leere Spalten fallen weg */
const halb=e=>!aufH()?false:e.dataset.h?e.dataset.h==='1':hy.matches?!/^w-(mood|now|jrn)$/.test(e.id)&&!e.matches('#w-tab.due'):e.classList.contains('half');
function paare(){if(!aufH())return;const sp=SP(),n=SZ(),L=hy.matches?[sp.flatMap(c=>[...c.children])]:sp.map(c=>[...c.children]),da=l=>l.filter(e=>!e.hidden&&!(Z&&e===Z.e));
 for(const l of L){let o=null;for(const e of da(l)){if(!halb(e)){if(o)o.classList.add('breit');o=null;e.classList.add('breit')}else if(o){o.classList.remove('breit');e.classList.remove('breit');o=null}else o=e}if(o)o.classList.add('breit')}
 let z=0;sp.forEach((c,i)=>{c.hidden=!hy.matches&&(i>=n||(!OM&&!da([...c.children]).length));if(!c.hidden)z++});$('dash').style.setProperty('--sp',hy.matches?2:Math.max(1,z))}

const MT={tag:'Mein Tag',woche:'Meine Woche',rout:'Routinen',rueck:'Rückblick'},inPlan=()=>tab==='mehr'&&(mt==='tag'||mt==='woche'),wName=()=>wo===0?'Diese Woche':wo===1?'Nächste Woche':wo===-1?'Letzte Woche':'Woche',wVon=()=>{const m=add(monday(),wo*7);return sh(ymd(m))+' bis '+sh(ymd(add(m,6)))};
/* Mehrere Änderungen auf einmal: gezeichnet wird erst am Ende */
let still=0;const buendel=f=>{still++;try{f()}finally{still--}draw()};
function draw(){if(Z||still)return;
 const T=today(),n=new Date();if(T!==cur){cur=T;vd=op=oT=null;dayAll=false;wk=mo=wo=0;wpd=(n.getDay()+6)%7;drawJ(true)}
 if(tab==='ziel'&&!isT())tab='ziele';if(tab!=='ziel')bea=false;
 look();
 document.body.dataset.tab=tab;document.body.dataset.lt=lt;document.body.dataset.mt=mt;for(const k of['heute','listen','ziele','ziel','mehr'])$('p-'+k).hidden=k!==tab;
 const at=tab==='ziel'?'ziele':tab,nb=([k,l])=>`<button data-a="tab" data-t="${k}"${k===at?' aria-current="page"':''}>${l}</button>`,E=Object.entries(TABS);
 paint($('nav'),E.slice(0,2).map(nb).join('')+'<button class="plus" data-a="dump" aria-label="Kopf leeren"></button>'+E.slice(2).map(nb).join(''));
 const si=(a,l,on,e,c='')=>`<button class="s" ${a}${on?' aria-current="page"':''}><em class="em" aria-hidden="true">${e}</em><span>${l}</span>${c?`<small>${c}</small>`:''}</button>`,mi=(k,e)=>si(`data-a="mt" data-k="${k}" data-neu="1"`,MT[k],tab==='mehr'&&mt===k,e);
 paint($('side'),`<p class="wm">Project You</p>`+si('data-a="tab" data-t="heute"','Heute',tab==='heute','☀️')+si('data-a="mt" data-k="tag" data-neu="1"','Wochenplan',inPlan(),'🗓️')+si('data-a="tab" data-t="listen"','Listen',tab==='listen','✅',String(aufg().filter(x=>dran(x)&&!kreisL(x.list)).length||''))+mi('rout','🔁')+mi('rueck','📊')+'<hr>'+si('data-a="tab" data-t="ziele"','Alle Bereiche',tab==='ziele','🧭')+AR().map(g=>{const[d,N]=gp(g);return si(`data-a="togoal" data-id="${esc(g.id)}"`,esc(g.text),tab==='ziel'&&pid===g.id,esc(emo(g)),N?Math.round(d/N*100)+' %':'')}).join('')+'<span class="gapp"></span>'+(inst==='available'?si('data-a="inst"','Als Mac-App laden','','⬇️'):'')+(dk&&(dks['menu-bar']==='prompt'||dks.notifications==='prompt')?si('data-a="dkon"','Erinnerungen an','','🔔'):'')+si('data-a="look"','Einstellungen','','⚙️')+'<button class="go" data-a="dump">Kopf leeren</button>');
 /* Kopf der Seite */
 const g=isT(),h=tab==='heute',td=tagD(),rück=h?V()!==T:mt==='tag'?td!==T:wo!==0;
 $('hz').hidden=!g;$('hd').hidden=!!g;$('beab').textContent=bea?'Fertig':'Bearbeiten';
 $('ttl').textContent=h?fmt(pd(V()),{weekday:'long'}):inPlan()?(mt==='woche'?wName():day(td).kl?'Kleiner Tag':'Mein Tag'):tab==='mehr'?MT[mt]:TABS[tab]||'';$('ttl').className=$('ttl').textContent.length>8?'lang':'';
 $('dat').textContent=h?fmt(pd(V()),{day:'numeric',month:'long'}):inPlan()?(mt==='woche'?wVon():long(td)):'';$('dat').hidden=!$('dat').textContent;
 $('zuh').hidden=!((h||inPlan())&&rück);$('zuh').dataset.a=h?'vd':'whe';$('zuh').dataset.day=T;$('zuh').textContent='Zu heute';$('wol').hidden=!(inPlan()&&mt==='woche');
 paint($('gear'),'<svg viewBox="0 0 256 256" aria-hidden="true"><path d="/*ZAHNRAD*/"/></svg>');
 ({heute:dHeute,listen:dListen,ziele:dGoal,ziel:dZiel,mehr:dMehr})[tab]();omZeig();tray();if(EIGEN&&fresh){const p=day().p||{};PY.zahl(pins(T).filter(b=>!p[b.id]).length+aufg().filter(x=>!x.done&&x.date&&x.date<=T&&(x.urgent||!day().kl)).length);PY.leer()}if(!EIGEN&&fresh)umzug()
}
/* In Claude: Hinweis auf die eigene App, bis er weggetippt ist */
function umzug(){const o=S.items.get('umzug')||{},e=$('umz');e.hidden=tab!=='heute'||OM||!!o.weg;if(!e.hidden)paint(e,`<h3>${o.t?'Deine eigene App':'Deine eigene App ist fertig'}</h3><p class="mut">${o.t?'Sobald sie läuft, nimm nur noch die. Was du hier änderst, kommt dort nicht an.':'Project You mit eigenem Symbol auf iPhone, iPad und Mac, ohne Claude zu öffnen.'}</p><div class="row">${btn('go','app',o.t?'Noch mal öffnen':'Einrichten')}${btn('txt','appweg',o.t?'Ausblenden':'Später',' style="padding:0 8px"')}</div>`)}
/* Kopf einer Kachel: Emoji, Name, Wert. Am iPhone öffnet ein Tippen die ganze Ansicht. Auf großen Bildschirmen klappt eine Kachel zu, sobald alles geschafft ist */
let auf=null;
function hd(w,e,t,r='',o={}){const x=$(w),voll=$('v-'+w.slice(2)),mini=hy.matches||!x.classList.contains('vo'),ok=o.n>0&&o.d>=o.n;
 if(!ok){delete un[w];fa[w]=0}else if(fa[w]===0){fa[w]=Date.now();setTimeout(draw,1500)}else if(fa[w]===undefined)fa[w]=1;
 const f=!OM&&!mini&&ok&&!un[w]&&Date.now()-fa[w]>1400,a=o.a||(mini&&voll?` data-a="auf" data-w="${w}"`:'');x.classList.toggle('fin3',f);
 paint(x.querySelector('.wh'),`<h3>${a?`<button${a}><em aria-hidden="true">${e}</em><span>${t}</span></button>`:`${e?`<em aria-hidden="true">${e}</em>`:''}<span>${t}</span>`}</h3>`+(f?`<button class="gs" data-a="unfold" data-w="${w}" aria-label="Geschafft, wieder aufklappen">geschafft</button>`:r!==''&&(!mini||o.r)?`<span class="ct">${r}</span>`:''));if(auf===w)$('dwt').textContent=o.g||t}
function orb(a,b,f){const o=$('ot');o.textContent=a;o.className=a.length>4?'l':'';$('ol').textContent=b;f=Math.max(0,Math.min(1,f));$('orb').style.setProperty('--p',(f*100).toFixed(2));$('orb').className=f?'':'null';[...$('ba').children].forEach((e,i)=>{e.className=i<Math.round(f*24)?'on':''});$('orb').setAttribute('aria-label',a+' '+b)}

/* Was an einem Tag dran ist. Heute, Tag und Woche rechnen alle hiermit, darum passt es immer zusammen */
const ohneG=d=>{const g=GB();return plan(d).filter(b=>b!==g)},istFrei=d=>!day(d).kl&&!ohneG(d).some(b=>!isPin(b)),weg=d=>planAll(d).filter(b=>b!==GB()).length-ohneG(d).length,
 kann=d=>plan(d).filter(b=>b.days.length<7&&!isPin(b)&&!(day(d).p||{})[b.id]),
 zahl=d=>{const D=day(d),p=D.p||{};if(D.kl){const q=D.ks||{},s=KS(),a=pins(d);return[s.filter((_,i)=>q[i]).length+a.filter(b=>p[b.id]).length,s.length+a.length]}const a=ohneG(d);return[a.filter(b=>p[b.id]).length,a.length]},
 tagD=()=>ymd(add(monday(),wo*7+wpd)),hol=d=>plan(d).some(b=>!isPin(b))?'Ausgelassenes zurückholen':'Plan zurückholen',
 bal=d=>{const[k,N]=zahl(d);return`<span class="tb"><i style="width:${N?Math.round(k/N*100):0}%"></i></span>`},
 leiste=(d,act)=>{const T=today(),m=monday(pd(d));return WD.map((x,i)=>{const e=ymd(add(m,i)),[k,N]=zahl(e);return`<button data-a="${act}" data-day="${e}" aria-pressed="${e===d}" class="${e===T?'td':''}${N&&k===N?' voll':''}" aria-label="${esc(long(e))}${N?`, ${k} von ${N} geschafft`:', frei'}">${x}<b>${add(m,i).getDate()}</b>${bal(e)}</button>`}).join('')};

/* Freie Zeit: Mond ab 18 Uhr, tagsüber Sonne */
const freiB=()=>{const h=new Date().getHours();$('w-now').className='breit fr';$('orb').dataset.e=h>=18||h<6?'🌙':'☀️'};
function nextUp(){for(let k=1;k<8;k++){const d=ymd(add(new Date(),k)),b=plan(d).filter(b=>!isPin(b)&&b.start).sort(byT)[0];if(b)return`<p class="nx">${k===1?'Morgen':'Am '+fmt(pd(d),{weekday:'long'})} um ${esc(b.start)}: ${nm(b)}</p>`}return''}
/* Was läuft gerade, was kommt danach */
function nowB(){const p=day().p||{},hm=uhrz(),ti=plan(today()).filter(b=>!isPin(b)),op=ti.filter(b=>!p[b.id]),on=op.filter(b=>b.start<=hm&&hm<b.end).pop(),nx=op.find(b=>b.start>hm);return{hm,ti,op,on,nx}}
/* Oberste Kachel: [links oben, rechts oben, Name, Unterpunkte, Knöpfe] */
function dNow(){
 $('w-now').className='breit';
 const v=V(),T=today(),R=(...a)=>`<div class="row">${a.join('')}</div>`,zt=l=>`<div class="row nw zt">${l||'<span></span>'}${btn('txt','ztag','Ganzer Tag')}</div>`;
 if(v!==T){const[k,N]=zahl(v),a=ohneG(v).filter(b=>b.start&&!isPin(b)),kl=day(v).kl;if(!a.length&&!kl){freiB();return['','',`<h2>${v<T?'Da war frei':'Da hast du frei'}</h2>`,'',zt('')]}
  orb(k+'/'+N,'geschafft',N?k/N:0);return[kl?'Kleiner Tag':v<T?'Rückblick':'Ausblick','',v<T?`<h2>${k===N?'Alles geschafft':k?`${k} von ${N} geschafft`:'Nichts abgehakt'}</h2>`:kl?'<h2>Nur das Nötigste</h2>':`<h2>Los geht es um ${esc(a[0].start)}</h2><p class="nx">${nm(a[0])}</p>`,'',R(btn('go','ztag','Ganzer Tag'))]}
 const D=day(),{hm,ti,op,on,nx}=nowB(),m=mins(hm),b=on||nx,x=foc(),ge=nGeb(),gl=[...aufg().filter(x=>x.date===T&&x.zeit&&!x.done).map(x=>[mins(x.zeit)-m,`<p class="nx tm">${esc(x.zeit)} ${nm(x)}, `]).filter(a=>a[0]>=-10&&a[0]<=120).sort((a,b)=>a[0]-b[0]).slice(0,2),...(ge&&ge.in<=30?[[ge.in,`<p class="nx">${esc(gName(ge.i))} um ${uhr(ge.t)}, `]]:[])].sort((a,b)=>a[0]-b[0]).map(([n,h])=>h+(n>0?dauer(n):'jetzt')+'</p>').join('');
 if(x&&x.ph){const t=x.L.s[x.f.n],w=x.nx>=0?x.L.s[x.nx]:'',go=l=>btn('go','fstart',l,` data-id="${esc(x.f.b)}" data-n="${x.nx}"`);if(x.ph<3)foR(x);else orb(String(minT(w)),'Minuten',1);
  return x.ph===1?[esc(x.L.t.split(':')[0]),'',`<h2>${tx(ohneM(t)||t)}</h2><p class="nx">Nur das. Alles andere kann warten.</p>`,'',R(btn('go','fend','Fertig'),btn('txt','fstop','Abbrechen'))]
   :[x.ph===2?'Pause':'Pause vorbei','',`<h2>${x.ph===2?'Kurz durchatmen':tx(ohneM(w)||w)}</h2>${x.ph===2?`<p class="nx">Danach ${tx(w)}</p>`:''}`,'',R(go(x.ph===2?'Pause beenden':'Weiter'),btn('txt','fstop','Schluss für jetzt'))]}
 if(D.kl){const s=KS(),ks=D.ks||{},n=s.filter((_,i)=>ks[i]).length,k=foN('klein');orb(n+'/'+s.length,'geschafft',n/s.length);
  return['Kleiner Tag','',`<h2>${n===s.length?'Das war genug für heute':'Das reicht heute'}</h2>`,sub(s.map((t,i)=>({t,d:ks[i]})),'klein','kstep'),gl+(k>=0?R(btn('go','fstart',minT(s[k])+' Min starten',` data-id="klein" data-n="${k}"`),btn('txt','kled','Ändern')):'')+R(btn('txt','klein','Doch ein normaler Tag',' style="padding:0"'),k>=0?'':btn('txt','kled','Ändern'))]}
 if(!all('block').length){freiB();return['','','<h2>Noch kein Wochenplan</h2><p class="nx">Trag einmal ein, was jede Woche gleich ist.</p>','',R(btn('go','wplan','Los geht\'s'))]}
 if(!b){freiB();return['','',`<h2>${ti.length?'Alles geschafft':'Heute hast du frei'}</h2>${nextUp()}${gl}`,'',zt('')]}
 const st=(D.s||{})[b.id]||{},a=mins(b.start),e=Math.max(a+1,mins(b.end)),f=op.find(c=>c!==b&&c.start>=b.start&&c.start>hm),k=foN(b.id),id=` data-id="${esc(b.id)}"`;
 on?orb(clk(e-m),e-m>=60?'Std übrig':'Min übrig',(e-m)/(e-a)):orb(b.start,'geht es los',0);
 return[on?'Jetzt':'Als Nächstes','bis '+esc(b.end),`<h2>${nm(b)}</h2>${phLine(b)}`,sub((b.steps||[]).map((t,i)=>({t,d:st[i]})),b.id,'pstep'),R(k>=0?btn('go','fstart','Fokus starten',`${id} data-n="${k}"`):btn('go','ptick','Fertig',id),btn('txt','skip','Auslassen',id))+zt(f?`<p class="nx">Danach ${esc(f.start)} ${nm(f)}</p>`:'')+gl]}
/* Eine Routine mit ihren sieben Punkten */
const hAct=x=>x.auto==='journal'?'jfocus':'hab',hr=x=>{const T=V(),m=monday(pd(T)),c=hDays(x,ymd(m),ymd(add(m,6))),g=+x.goal||1,on=hOn(x,T);return fz(`<div class="fz">${x.auto==='water'?'':ck(hAct(x),x.id,on,x.text,` data-day="${T}"`)}<button class="tx" data-a="edit" data-id="${esc(x.id)}">${esc(emo(x))} ${esc(x.text)}<span class="dots" role="img" aria-label="${c} von ${g} diese Woche">${WD.map((_,i)=>{const d=ymd(add(m,i));return`<i class="${hOn(x,d)?'on ':''}${d===T?'td':''}"></i>`}).join('')}</span></button><span class="ct">${c}/${g}</span></div>`,on?' done':'')};
const ln=(a,id,on,t,s='',x='')=>`<button class="ln" data-a="${a}" data-id="${esc(id)}" aria-pressed="${!!on}"${x}><i>${HK}</i><span>${t}${s?`<small>${s}</small>`:''}</span></button>`;
/* Ein Punkt im Plan: eigene Kachel, dicke Überschrift, großer Kreis, darunter die Unterpunkte. Erledigt wechselt die Kachel die Farbe und klappt kurz danach zu */
const iz=(a,b)=>`<b class="iz">${esc(a)}${b&&b!==a?`<small>${esc(b)}</small>`:''}</b>`;
function punkt(b,o){const{q,st,v,T,hm}=o,K=v+'|'+b.id,dn=!!q[b.id],neu=dn&&just[K],auf=op===K,cu=v===T&&!dn&&b.start&&b.start<=hm&&hm<b.end,s=b.steps||[],zeig=auf||neu||!dn,noch=cu?mins(b.end)-mins(hm):0,e=esc(emo(b,'🕐'));
 return`<li class="i${dn?' fin':''}${neu?' neu':''}${cu?' now':''}${auf?' auf':''}">${iz(b.start||'Tag',b.end)}<div class="ib"><div class="ik"><span class="ie" aria-hidden="true">${e}</span><button class="in" data-a="popen" data-id="${esc(b.id)}" aria-expanded="${auf}"><strong><span class="ev" aria-hidden="true">${e} </span>${esc(b.text)}</strong><small><s>${b.start?`${esc(b.start)}<span class="bs"> bis ${esc(b.end)}</span>`:'den ganzen Tag'}</s>${noch?`<u><s>, </s>noch ${clk(noch)} ${noch>=60?'Std':'Min'}</u>`:''}</small></button>${ck('ptick',b.id,dn,b.text,'',' g')}</div>${zeig?sub(s.map((t,i)=>({t,d:st[i]})),b.id,'pstep')+(b.note&&(!o.w||auf)?`<p class="nt">${tx(b.note)}</p>`:''):''}${auf?`<div class="row act">${btn('txt','skip','Auslassen',` data-id="${esc(b.id)}"`)}${btn('txt','edit','Ändern',` data-id="${esc(b.id)}"`)}</div>`:''}</div></li>`}
/* Kleine Zeile im Plan, für Gebete und den kleinen Tag */
const zeile=(z,e,t,on,act,id,n,k='')=>`<li class="i${on?' fin':''}${k}">${iz(z)}<div class="ib"><div class="ik"><span class="ie" aria-hidden="true">${e}</span><div class="in"><strong>${e?`<span class="ev" aria-hidden="true">${e} </span>`:''}${tx(t)}</strong>${k?`<small><s>${esc(z)}</s></small>`:''}</div>${ck(act,id,on,t,` data-n="${n}"`,' g')}</div></div></li>`,
 klListe=(d,o,nur)=>{const q=day(d).ks||{};return KS().map((t,i)=>zeile(i+1+'.','',t,q[i],'kstep','klein',i)).join('')+(nur?'':pins(d).map(b=>punkt(b,o)).join(''))};
/* Emoji einer Aufgabe: ihr eigenes, sonst das ihrer Liste */
const aEmo=x=>x.emo||(x.g&&S.items.get(x.g).compact?emo(S.items.get(x.g)):listen().get(x.list||''))||'✅';
const nixT=d=>{const T=today(),a=all('block').filter(b=>!isPin(b)),s=a.map(b=>b.from||'').sort()[0];return d===T?planAll(d).some(b=>!isPin(b))?'Heute hast du frei.':'Nichts geplant, der Tag gehört dir.':s&&d<s?'Da gab es den Plan noch nicht.':planAll(d).some(b=>!isPin(b))?d<T?'Der Tag war frei.':'Der Tag ist frei.':'Hier ist nichts geplant.'};
/* Knöpfe unter einem Tag. Jeder lässt sich mit dem nächsten wieder umkehren */
const fuss=(d,c)=>day(d).kl?btn(c,'klein','Doch ein normaler Tag')+btn(c,'kled','Ändern'):(d>=today()&&!istFrei(d)?btn(c,'klein','Kleiner Tag'):'')+(kann(d).length?btn(c,'free','Tag frei machen'):'')+(weg(d)?btn(c,'unskip',hol(d)):'');

/* Heute: nur die Übersicht. Der ganze Tag steht unter „Woche“ */
function dHeute(){
 const T=today(),v=V(),jz=v===T,vg=v<T,zk=v>T,D=day(v),hm=uhrz(),p=D.p||{},pl=plan(v),kl=jz&&!!D.kl,gz=gzt(v),gB=GB();
 /* Die Tagesleiste stellt die ganze Seite um. Das große Projekt gibt es nur heute */
 $('p-heute').dataset.tag=$('d-w').dataset.tag=v;paint($('strip'),leiste(v,'vd'));
 const nw=dNow();$('hl').textContent=nw[0];$('hb').textContent=nw[1];paint($('now'),nw[2]);paint($('hs'),nw[3]);paint($('nst'),nw[4]);
 /* Stimmung */
 const mo5=mv(D);$('w-mood').hidden=zk;const sn=mN();hd('w-mood','',jz?'Wie geht es dir heute?':'Wie ging es dir?','<button data-a="moo" aria-label="Emojis und Wörter ändern">Ändern</button>',{r:1});$('mood').classList.toggle('set',!!mo5);$('kfrag').hidden=!(jz&&mo5&&mo5<3&&!kl);paint($('mood'),mE().map((m,i)=>`<button data-a="md" data-n="${i+1}" aria-pressed="${mo5===i+1}" aria-label="Stimmung: ${esc(sn[i])}"><em aria-hidden="true">${esc(m)}</em><small>${esc(sn[i])}</small></button>`).join(''));
 /* Tabletten und anderes Angepinntes mit Uhrzeit. Ist es so weit, leuchtet die Kachel */
 const pin=pins(v),pd1=pin.filter(b=>p[b.id]).length,z1=pin.length&&pin.every(b=>b.start===pin[0].start)?pin[0].start:'',due=jz&&pin.some(b=>!p[b.id]&&b.start&&b.start<=hm);$('w-tab').hidden=!pin.length;$('w-tab').classList.toggle('due',due);
 hd('w-tab',pin.length&&pin.every(b=>emo(b)==='💊')?'💊':'🔔',z1&&hy.matches?esc(z1)+' Uhr':'Nicht vergessen',pd1+' von '+pin.length,{d:pd1,n:pin.length});
 paint($('k-tab'),pin.map(b=>ln('ptick',b.id,p[b.id],nm(b),hy.matches?(z1?'':esc(b.start||'')):[b.start&&esc(b.start)+' Uhr',b.note&&esc(b.note)].filter(Boolean).join('. '))).join(''));
 /* Aufgaben */
 const ts=aufg(),mine0=ts.filter(x=>x.date===v||(vg&&x.done&&x.doneAt===v)),old0=jz?ts.filter(x=>!x.done&&x.date&&x.date<T):[],nur=x=>!kl||x.urgent||x.done,mine=srt(mine0.filter(nur)),old=old0.filter(nur),cn=mine0.filter(x=>!x.done&&!x.urgent),nx=(jz?ts:[]).filter(x=>!x.done&&x.date>T).sort((a,b)=>a.date<b.date?-1:1),nd=nx[0]&&nx[0].date,of=mine.filter(x=>!x.done).length+old.length,kz=[...old,...mine];
 hd('w-task','✅',hy.matches&&jz?'Heute':'Aufgaben',of?of+' offen':'',{d:mine.filter(x=>x.done).length,n:mine.length+old.length,g:jz?'Aufgaben für heute':'Aufgaben'});
 paint($('k-task'),kz.length?kz.slice(0,3).map(x=>ln('tick',x.id,x.done,nm(x))).join('')+(kz.length>3?`<p class="mehr">und ${kz.length-3} mehr</p>`:''):`<b class="v">frei</b><p class="s">${kl?'Nichts Dringendes':'Keine Aufgabe'}</p>`);
 paint($('tasks'),(old.length?ul(old,{date:1})+(kl?'':btn('soft','pull','Alle auf heute setzen',' style="margin-top:9px"')):'')+(mine.length?ul(mine):kl&&cn.length?'':leerT(`${kl?'Nichts Dringendes.':jz?'Heute steht nichts an.':vg?'Da stand nichts an.':'Noch nichts geplant.'}${nd&&!kl?' Weiter geht es '+(nice(nd)==='Morgen'?'morgen':'am '+esc(nice(nd)))+' mit '+(nx.filter(x=>x.date===nd).length===1?'einer Aufgabe':nx.filter(x=>x.date===nd).length+' Aufgaben')+'.':''}`)));
 {const e=$('in-today'),t='Neue Aufgabe für '+(jz?'heute':fmt(pd(v),{weekday:'long'}));e.form.hidden=vg;e.placeholder=t;e.setAttribute('aria-label',t)}
 paint($('light'),jz&&(kl||(mv(D)&&mv(D)<3))&&cn.length?`<p style="padding:10px 4px 0">${kl?`${cn.length===1?'Eine Aufgabe ist':cn.length+' Aufgaben sind'} nicht dringend und ${cn.length===1?'darf':'dürfen'} warten.`:'Mach heute ruhig langsam. Was nicht dringend ist, darf warten.'}</p>${btn('soft','lighten','Auf morgen schieben',' style="margin-top:9px"')}`:'');
 /* Gebete und anderes mit mehreren Punkten */
 const gb=pl.filter(b=>isPin(b)&&(b.steps||[]).length>1);$('w-geb').hidden=!gb.length;let gd=0,ga=0;gb.forEach(b=>{const st=(D.s||{})[b.id]||{};ga+=b.steps.length;gd+=b.steps.filter((_,i)=>st[i]).length});const ng=jz&&gb.length?nGeb():null,go=S.items.get('gebet'),hasG=gB&&gb.includes(gB),ne=ng&&hasG,gt1=gb.length===1?esc(gb[0].text):'Den ganzen Tag',mn=ne&&hy.matches;
 hd('w-geb',hasG?'🕌':'🔁',mn?esc(gName(ng.i)):gt1,gd+'/'+ga,{d:gd,n:ga,g:gt1});
 paint($('k-geb'),(ne?`<b class="v">${uhr(ng.t)}</b><p class="s">${ng.mo?'morgen früh':dauer(ng.in)}</p>`:`<b class="v">${gd} von ${ga}</b><p class="s">${hasG&&!gz?'Stadt wählen für die Zeiten':jz?'heute':vg?'gebetet':'an diesem Tag'}</p>`)+(gb[0]&&gb[0].steps.length<6?`<div class="pt">${gb[0].steps.map((t,i)=>{const on=((D.s||{})[gb[0].id]||{})[i];return`<button data-a="pstep" data-id="${esc(gb[0].id)}" data-n="${i}" aria-pressed="${!!on}" aria-label="${esc(t)} abhaken"><i>${on?HK:esc(t[0])}</i></button>`}).join('')}</div>`:''));
 paint($('geb'),`<ul class="fl">${gb.map(b=>{const st=(D.s||{})[b.id]||{};return b.steps.map((t,i)=>{const k=gn(t);return fz(`<div class="fz">${ck('pstep',b.id,st[i],t,` data-n="${i}"`)}<span class="tx" style="min-height:0">${esc(t)}</span>${gz&&k!==undefined?`<b>${uhr(gz[k])}</b>`:''}</div>`,(st[i]?' done':'')+(ng&&!ng.mo&&k===ng.i?' nxt':''))}).join('')}).join('')}</ul>`+(hasG?`<button class="ort" data-a="ort"><span>${gz?esc(go.ort)+', nach UOIF':'Gebetszeiten einschalten'}</span><u>${gz?'Stadt ändern':'Stadt wählen'}</u></button>`:''));
 /* Wasser */
 const wh=all('habit').find(h=>h.auto==='water'),w=ml(D),N=wh?wh.ml||2000:2000,wq=Math.min(1,w/N);$('w-was').hidden=!wh||zk;hd('w-was','💧','Wasser');$('wf').style.height=(wq*100).toFixed(1)+'%';paint($('k-was'),`<b class="v">${li(w)} L</b><p class="s">${w>=N?'geschafft':'von '+li(N)+' L'}</p><div class="pl">${[100,250,500].map(k=>`<button data-a="wup" data-n="${k}" aria-label="${k} Milliliter dazu">+${k}</button>`).join('')}</div>`);$('wv').style.transform='translateY('+(118-94*wq).toFixed(1)+'px)';$('wn').textContent=`${li(w)} von ${li(N)} L`;
 /* Routinen */
 const H=habO().filter(x=>x.auto!=='water'),hd1=H.filter(x=>hOn(x,v)).length;$('w-rout').hidden=kl||zk;hd('w-rout','🔁',hy.matches&&H.length?hd1+' von '+H.length:'Routinen',H.length?hd1+' von '+H.length:'',{d:hd1,n:H.length,g:'Routinen'});
 paint($('k-rout'),H.length?`<div class="ebs">${H.slice(0,6).map(x=>`<button class="eb" data-a="${hAct(x)}" data-id="${esc(x.id)}" data-day="${v}" aria-pressed="${hOn(x,v)}" aria-label="${esc(x.text)}"><span>${esc(emo(x))}</span></button>`).join('')}</div>`:'<p class="s" style="margin-top:8px">Noch keine angelegt</p>');
 paint($('hab-today'),(H.length?`<ul class="fl">${H.map(hr).join('')}</ul>`:'')+(H.length?'':btn('soft','mt','Routine anlegen',' data-k="rout" style="margin-top:10px"')));
 /* Großes Projekt */
 const big=AR().find(g=>(g.phases||[]).length);$('w-proj').hidden=!big||kl||!jz;if(big){const f=(big.phases||[])[phNow(big)],[gd,gN]=gp(big),last=zielP(big),left=Math.round((pd(last.to)-pd(T))/864e5);
  hd('w-proj',esc(emo(big)),esc(big.sub||'')||esc(big.text),'',{a:` data-a="togoal" data-id="${esc(big.id)}"`});paint($('k-proj'),`<b class="v">${left>=0?left+(left===1?' Tag':' Tage'):Math.round(gd/gN*100)+' %'}</b><p class="s">${f?(f.from<=T?'':'ab '+esc(sh(f.from))+': ')+esc(f.t):''}</p><div class="bar" role="img" aria-label="${gd} von ${gN} geschafft"><i style="width:${gd/Math.max(1,gN)*100}%"></i></div>`)}
 /* Journal */
 hd('w-jrn','📓','Journal',D.q1||D.q2||D.note?'geschrieben':'',{r:1});$('w-jrn').hidden=zk;paint($('k-jrn'),`<p style="margin-top:7px;font-weight:600">${esc(frag(v)[0])}</p>`);
 place(due);paare();drawJ()}
function drawJ(f){const D=day(V()),[a,b]=frag(V());$('jq').textContent=a;$('jq2').textContent=b;$('jq2').hidden=$('j-q2').hidden=!D.q2&&document.activeElement!==$('j-q2');for(const k of['q1','q2','note']){const e=$('j-'+k);if(f||(e!==document.activeElement&&!jt))if(e.value!==(D[k]||''))e.value=D[k]||''}}

/* Kacheln verschieben. Die Kachel schwebt am Finger, ein Platzhalter zeigt, wo sie landet */
const lay=k=>{const b=BX().getBoundingClientRect();return{l:b.left+k.offsetLeft,t:b.top+k.offsetTop,w:k.offsetWidth,h:k.offsetHeight}};
function omZeig(){const be=tab==='ziel'&&bea;document.body.classList.toggle('om',OM);document.body.classList.toggle('be',be);$('om').hidden=!OM&&!be;$('omr').hidden=$('oma').hidden=!OM;$('omt').textContent=OM?'Zieh die Kacheln dorthin, wo du sie haben willst.':'Tipp in ein Feld und schreib. Gespeichert wird von selbst.';
 const alle=aufH()||!OM?Object.keys(KN).map(k=>$('w-'+k)):[...SP(),LA()].flatMap(c=>[...c.children]);
 for(const e of alle){const o=e.querySelector('.gro'),soll=OM&&e.parentNode!==LA(),k=esc(kK(e)),t=esc(kN(e));if(o&&!soll)o.remove();if(!o&&soll){const n=document.createElement('div');n.className='gro';n.innerHTML=`<button class="grw" data-a="kweg" data-k="${k}" aria-label="${t} ausblenden"></button><button class="grh" data-k="${k}" aria-label="${t} verschieben, auch mit den Pfeiltasten"></button>`;e.append(n)}}
 if(OM){const a=[...LA().children];paint($('oma'),a.length?'<span class="sm mut">Ausgeblendet:</span>'+a.map(e=>`<button class="chp plu" data-a="kher" data-k="${esc(kK(e))}">${esc(kN(e))}</button>`).join(''):'')}}
function kSichern(){const k=kF(),id=c=>[...c.children].map(kK).filter(x=>!aufH()||KN[x]).join(),a=id(LA()),s=SP().slice(0,SZ()).map(id).join('|')+(a?'~'+a:'');S.items.has('kacheln')?upd('kacheln',{[k]:s}):put({type:'set',[k]:s},'kacheln')}
const ruhe=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
function zFlip(fn){const k=SP().flatMap(c=>[...c.children]).filter(q=>!q.hidden&&!(Z&&q===Z.e)),a=new Map(k.map(q=>[q,q.getBoundingClientRect()]));fn();paare();if(!ruhe())for(const q of k){if(!q.isConnected||q.parentNode===LA())continue;const r=a.get(q),n=lay(q),dx=r.left-n.l,dy=r.top-n.t;if(Math.abs(dx)+Math.abs(dy)>2)q.animate([{transform:`translate(${dx}px,${dy}px)`},{transform:'none'}],{duration:240,easing:'cubic-bezier(.2,.8,.2,1)'})}}
const zHin=()=>{Z.e.style.transform=`translate(${Z.x-Z.dx}px,${Z.y-Z.dy}px)`};
function zStart(e,x,y,id){const r=lay(e),p=document.createElement('div');p.className='platz'+(e.classList.contains('half')?' half':'')+(e.classList.contains('breit')?' breit':'');p.dataset.h=halb(e)?'1':'0';p.style.height=r.h+'px';e.before(p);
 Object.assign(e.style,{position:'fixed',left:0,top:0,width:r.w+'px',height:r.h+'px',margin:0,zIndex:60});e.classList.add('zi');Z={e,p,id,dx:x-r.l,dy:y-r.t,x,y};zHin();document.body.classList.add('zieh');zLauf()}
/* Wohin zeigt der Finger? Nebeneinander zählt links oder rechts, sonst oben oder unten */
function zZiel(){const{e,p,x,y}=Z,sp=SP();let c=sp[0];if(!hy.matches){let b=1e9;for(const k of sp){if(k.hidden)continue;const r=k.getBoundingClientRect(),d=x<r.left?r.left-x:x>r.right?x-r.right:0;if(d<b){b=d;c=k}}}
 const hb=p.dataset.h==='1',L=[...c.children].filter(k=>k!==e&&!k.hidden),vor=L.find(k=>{if(k===p)return false;const r=lay(k);return hb&&halb(k)&&!k.classList.contains('breit')&&y>r.t&&y<r.t+r.h?x<r.l+r.w/2:y<r.t+r.h/2})||null;
 if(p.parentNode===c&&(L[L.indexOf(p)+1]||null)===vor)return;zFlip(()=>c.insertBefore(p,vor))}
/* Am Rand läuft die Seite mit */
function zLauf(){if(!Z)return;const H=innerHeight,v=Z.y<100?(Z.y-100)/7:Z.y>H-150?(Z.y-H+150)/7:0;if(v){scrollBy(0,v);zZiel()}Z.f=requestAnimationFrame(zLauf)}
function zEnde(){const z=Z;if(!z||z.zu)return;z.zu=1;cancelAnimationFrame(z.f);const n=lay(z.p),fertig=()=>{z.p.replaceWith(z.e);for(const k of['position','left','top','width','height','margin','zIndex','transform'])z.e.style[k]='';z.e.classList.remove('zi');document.body.classList.remove('zieh');Z=null;paare();kSichern()};
 if(ruhe())return fertig();const a=z.e.animate([{transform:z.e.style.transform},{transform:`translate(${n.l}px,${n.t}px)`}],{duration:190,easing:'cubic-bezier(.2,.8,.2,1)'});a.onfinish=a.oncancel=fertig}
function kTast(k,r){const e=kEl(k),sp=SP().filter(c=>!c.hidden),ph=hy.matches,nb=(q,d)=>{do q=d<0?q.previousElementSibling:q.nextElementSibling;while(q&&q.hidden);return q};
 zFlip(()=>{if(r==='ArrowUp'||(ph&&r==='ArrowLeft')){const v=nb(e,-1);if(v)v.before(e)}else if(r==='ArrowDown'||(ph&&r==='ArrowRight')){const v=nb(e,1);if(v)v.after(e)}else{const c=sp[sp.indexOf(e.parentNode)+(r==='ArrowLeft'?-1:1)];if(c){const i=[...e.parentNode.children].indexOf(e);c.insertBefore(e,c.children[i]||null)}}});kSichern();e.querySelector('.grh').focus();e.scrollIntoView({block:'nearest'})}
{let halt=0,hp=null,stumm=0;const los=()=>{clearTimeout(halt);halt=0};
 document.addEventListener('pointerdown',e=>{if(e.button||Z||!e.isPrimary)return;los();hp={x:e.clientX,y:e.clientY};const o=e.target.closest('.gro');
  if(OM){if(!o||e.target.closest('.grw'))return;const w=o.parentNode;if(e.pointerType!=='touch'||e.target.closest('.grh')){e.preventDefault();e.target.closest('.grh')&&e.target.closest('.grh').focus();zStart(w,e.clientX,e.clientY,e.pointerId)}else halt=setTimeout(()=>zStart(w,hp.x,hp.y,e.pointerId),200)}
  else if(e.pointerType==='touch'&&!bea&&e.target.closest('.col>*,.kol>*')&&!e.target.closest('input,textarea,.ch,.ck'))halt=setTimeout(()=>{stumm=Date.now()+900;A.ord()},620)});
 document.addEventListener('pointermove',e=>{if(Z){if(e.pointerId===Z.id&&!Z.zu){Z.x=e.clientX;Z.y=e.clientY;zHin();zZiel()}}else if(halt&&Math.hypot(e.clientX-hp.x,e.clientY-hp.y)>10)los()});
 for(const t of['pointerup','pointercancel'])document.addEventListener(t,e=>{los();if(Z&&e.pointerId===Z.id)zEnde()});
 addEventListener('scroll',()=>{if(!Z)los()},{passive:true});
 document.addEventListener('contextmenu',e=>{if(Date.now()<stumm||(OM&&e.target.closest('.gro')))e.preventDefault()});
 document.addEventListener('click',e=>{if(Date.now()<stumm){e.stopPropagation();e.preventDefault()}},true);
 document.addEventListener('keydown',e=>{const g=OM&&e.target.closest&&e.target.closest('.grh');if(g&&/^Arrow/.test(e.key)){e.preventDefault();kTast(g.dataset.k,e.key)}else if(OM&&e.key==='Escape')A.ord()})}
const zBlock=e=>{if(Z)e.preventDefault()};

/* Eine Liste ist überall dieselbe: unter „Listen“ zum Aufklappen (wo='l'), unter „Leben“ als Kachel (wo='z') */
const reihe=a=>a.length?`<ul class="fl">${a.map(x=>tr(x,{pl:1})).join('')}</ul>`:'',lfo=(l,wo,q,k)=>`<form class="add" data-f="ltask" data-l="${esc(l)}"><input id="${wo}t|${esc(k||l)}" data-d placeholder="${esc(q)}" aria-label="${esc(q)}" autocomplete="off"><button class="plus" aria-label="Hinzufügen"></button></form>`,
 absn=(f,a,z='',w='')=>a.length?`<p class="dgh abs">${w?`<button data-a="zed" data-w="${esc(w)}">${z}${esc(f.t)}</button>`:`<span>${z}${esc(f.t)}</span>`}<small class="${f.to<today()?'urg':''}">${f.from>today()?'ab '+esc(sh(f.from)):'bis '+esc(sh(f.to))}</small></p>${reihe(a)}`:'';
/* Eine Kachel: Emoji, Name, Wert, Inhalt */
const wa=(e,t,c,b,k='')=>`<div class="w"><div class="wh"><h3>${k?`<button${k}><em aria-hidden="true">${e}</em><span>${t}</span></button>`:`<em aria-hidden="true">${e}</em><span>${t}</span>`}</h3>${c?`<span class="ct">${c}</span>`:''}</div>${b}</div>`;
/* Etwas zum Abzählen, zum Beispiel Fastentage: Kreise, darunter die eingeplanten */
function kreise(k,a){const e=esc(k.id),nx=a.find(x=>x.g===k.id&&!x.done&&!x.date),q=a.filter(x=>x.g!==k.id&&!x.done);
 return`<div class="cp">${(k.steps||[]).map((s,n)=>`<button data-a="step" data-id="${e}" data-n="${n}" aria-pressed="${!!s.d}" class="${s.date&&!s.d?'plan':''}" aria-label="${esc(s.t)}${s.date?', '+esc(nice(s.date)):''}">${n+1}</button>`).join('')}</div>`+reihe(srtL([...a.filter(x=>x.g===k.id&&x.date&&!x.done),...q]))+(nx?btn('chp plu','when',esc(nx.kt)+' einplanen',` data-id="${esc(nx.id)}" style="margin-top:12px"`):'')}
function liste(l,wo,key){const T=today(),a=aufg().filter(x=>(x.list||'')===l),k=kreisL(l);if(k)return kreise(k,a);
 const b=a.filter(x=>x.ph===undefined),alt=b.filter(x=>x.done&&x.doneAt!==T).sort((x,y)=>x.doneAt<y.doneAt?1:-1);let h=reihe([...srtL(b.filter(x=>!x.done)),...b.filter(x=>x.done&&x.doneAt===T)]),n='';
 for(const g of all('goal').filter(g=>gL(g)===l&&(g.phases||[]).length)){const pn=phNow(g),P=p=>a.filter(x=>x.g===g.id&&x.ph===p),sp=[];g.phases.forEach((f,p)=>{const w=wo==='z'?`${g.id}|phases|${p}|t`:'';if(p===pn)h+=absn(f,P(p),'📍 ',w);else if(pn<0||p<pn)h+=absn(f,P(p).filter(x=>!x.done||x.doneAt===T),'',w);else if(P(p).length)sp.push([f,p])});
  if(wo==='l'&&sp.length)n+=acc('sp'+l,'x','Später im Zeitplan',sp.length===1?'1 Abschnitt':sp.length+' Abschnitte',()=>sp.map(([f,p])=>absn(f,P(p))).join(''))}
 return(h||(wo==='l'?leerT('Noch nichts drin.'):''))+lfo(l,wo,h||wo==='l'?'Neu in '+(l||'Sonstiges'):'Erster kleiner Schritt',key)+n+(alt.length?acc('er'+wo+l,'x','Erledigt',alt.length,()=>reihe(alt.slice(0,40))):'')}
/* Zu welchem Lebensbereich eine Liste gehört */
const berL=l=>{const k=all('goal').find(g=>g.parent&&gL(g)===l);return k?S.items.get(k.parent):l?AR().find(g=>gLs(g).includes(l)):null};
/* Listen: jede Liste ist eine eigene Kachel, offen, bis man sie zuklappt. „Geplant“ und „Einkaufen“ stehen daneben, am iPhone in eigenen Reitern */
const lK=l=>'l:'+encodeURIComponent(l).replace(/~/g,'%7E'),zuK=()=>new Set(String((S.items.get('kacheln')||{}).zu||'').split(',').filter(Boolean)),
 lKach=(k,e,t,c,b,kopf='',unter='')=>{const z=!hy.matches||k.startsWith('l:')?zuK().has(k):false,kn=!hy.matches||k.startsWith('l:');return`<div class="w lik"><div class="wh"><h3>${kopf?`<button${kopf}><em aria-hidden="true">${e}</em><span>${t}${unter}</span></button>`:`<em aria-hidden="true">${e}</em><span>${t}</span>`}</h3>${c!==''?`<span class="ct">${c}</span>`:''}${kn?`<button class="kz" data-a="kzu" data-k="${esc(k)}" aria-expanded="${!z}" aria-label="${t} ${z?'aufklappen':'zuklappen'}"></button>`:''}</div>${z?'':b}</div>`};
let legT={k:'',s:null};
function dListen(){
 const ph=hy.matches,T=today(),ts=aufg(),v14=ymd(add(new Date(),-14));if(ph)seg($('lt'),'lt',[['geplant','Geplant'],['sammlung','Listen'],['einkaufen','Einkaufen']],lt);
 $('l-fest').hidden=!ph||lt==='sammlung';$('l-kol').hidden=ph&&lt!=='sammlung';if(OM&&omF===kF())return;
 const fest=k=>{if(k==='einkaufen'){const shp=all('shop'),o=shp.filter(x=>!x.done),d=shp.filter(x=>x.done);return lKach('kauf','🛒','Einkaufen',o.length||'',`<form class="add" data-f="shop" id="fs"><input id="in-shop" data-d placeholder="Was fehlt?" aria-label="Neuer Einkauf" autocomplete="off"><button class="plus" aria-label="Hinzufügen"></button></form>`+(shp.length?ul([...o,...d])+(d.length?btn('soft','clear','Gekauftes entfernen',' style="margin-top:10px"'):''):leerT('Die Liste ist leer.')))}
  const pl=ts.filter(x=>!x.done&&x.date),g={},dl=ts.filter(x=>x.done&&x.doneAt>=v14).sort((a,b)=>a.doneAt<b.doneAt?1:-1);for(const x of pl){const q=x.date<T?'0':x.date;(g[q]=g[q]||[]).push(x)}
  return lKach('geplant','🗓️','Geplant',pl.length||'',`<form class="add" data-f="plan" id="fp"><input id="in-plan" data-d placeholder="Neue Aufgabe" aria-label="Neue geplante Aufgabe" autocomplete="off"><button class="plus" aria-label="Hinzufügen"></button><span class="ex"><input type="date" id="in-date" data-d value="${T}" aria-label="Tag"></span></form>`+(Object.keys(g).sort().map(k=>`<p class="dgh${k==='0'?' urg':''}">${k==='0'?'Liegen geblieben':esc(nice(k))}</p>${ul(srt(g[k]),{date:k==='0',l:1})}`).join('')||leerT('Nichts eingeplant.'))+(dl.length?acc('fin','x','Erledigt',dl.length,()=>ul(dl)):''))};
 if(ph&&lt!=='sammlung'){paint($('l-kol'),'');paint($('l-fest'),fest(lt));return}paint($('l-fest'),'');
 const em2=listen(),ls=geordnet([...new Set([...LD().map(x=>x.n).filter(Boolean),...ts.filter(x=>!x.done||x.doneAt>=v14).map(x=>x.list||''),...all('goal').filter(g=>g.parent).map(gL)])].sort((a,b)=>!a-!b||a.localeCompare(b,'de')),'listen',lK),
  kl=ls.map(l=>{const a=ts.filter(x=>(x.list||'')===l),k=kreisL(l),b=berL(l),n=esc(l||'Sonstiges'),of=a.filter(dran).length;return[lK(l),lKach(lK(l),esc(em2.get(l)||'📋'),n,k?(k.steps||[]).filter(s=>s.d).length+' von '+(k.steps||[]).length:of||'',liste(l,'l'),` data-a="led" data-l="${esc(l)}" aria-label="${n} ändern"`,b&&b.text!==l?`<small>${esc(b.text)}</small>`:''),l||'Sonstiges']});
 const n=nS(),sp=ph?[kl]:reihum(kl,n);if(!ph){while(sp.length<n)sp.push([]);
  /* Von Haus aus: oben „Geplant“ und „Einkaufen“, dann jede Liste dorthin, wo am meisten Platz ist. Solange die App offen ist, bleibt es dabei */
  const a=[['geplant',fest('geplant'),'Geplant'],['kauf',fest('einkaufen'),'Einkaufen'],...kl],k=n+a.map(x=>x[0]).join();
  if(legT.k!==k){const h=Array(n).fill(0),z=(t,r)=>(t.match(r)||[]).length;legT={k,s:new Map(a.map(([q,t],i)=>{const c=i<2?i:h.indexOf(Math.min(...h));h[c]+=2.4+z(t,/<li/g)+.6*z(t,/"dgh/g)+(t.includes('"cp"')?2.5:0);return[q,c]}))}}
  sp.splice(0,n,...Array.from({length:n},(_,i)=>a.filter(x=>legT.s.get(x[0])===i)))}
 paint($('l-kol'),gelegt(sp,'<button class="soft" data-a="lneu" data-von="">Neue Liste</button>'))}
/* Zu einer Liste springen, auch wenn sie gerade zu ist */
function zeigL(l){if(tab!=='listen')return;lt='sammlung';const k=lK(l),z=zuK();if(z.delete(k))setZu(z);else draw();const e=[...document.querySelectorAll('#l-kol .kol>*')].find(e=>e.dataset.k===k);if(e)e.scrollIntoView({block:'center',behavior:ruhe()?'auto':'smooth'})}
function setZu(z){const zu=[...z].join();S.items.has('kacheln')?upd('kacheln',{zu}):put({type:'set',zu},'kacheln')}

/* Woche: normal ein Tag in groß, auf Wunsch alle sieben. Routinen und Rückblick daneben */
function dMehr(){const p=inPlan(),o=[['tag','Tag'],['woche','Woche']];seg($('mseg'),'mt',mb.matches?o:[...o,['rout','Routinen'],['rueck','Rückblick']],mt);$('mseg').hidden=mb.matches&&!p;for(const k of['plan','rout','rueck'])$('m-'+k).hidden=k!==(p?'plan':mt);({tag:dTag,woche:dWoche,rout:dHab,rueck:dRec})[mt]()}
function dTag(){$('wtl').hidden=$('wp').hidden=false;$('wpw').hidden=true;
 const T=today(),d=tagD(),D=day(d),jz=d===T,hm=uhrz(),q=D.p||{},o={q,v:d,T,hm},P=b=>punkt(b,{...o,st:(D.s||{})[b.id]||{}}),[k,N]=zahl(d),kl=!!D.kl,a=ohneG(d),gB=GB(),gz=gB&&!(D.sk||{})[gB.id]?gzt(d):null,gs=(D.s||{})[gB&&gB.id]||{},au=aufD(d),mz=au.filter(x=>x.zeit&&x.date===d),oz=au.filter(x=>!mz.includes(x));
 $('wp').dataset.tag=d;paint($('wpd'),leiste(d,'wzu'));
 const vb=b=>jz&&b.start&&b.end<=hm&&!(isPin(b)&&!q[b.id]),fr=a.filter(vb),zu=jz&&!dayAll;
 /* Die Gebete stehen an jedem Tag da, auch am kleinen und am freien */
 const immer=kl||istFrei(d),gbz=gz?gB.steps.map((t,i)=>{const n=gn(t);if(n===undefined)return 0;const u=uhr(gz[n]);return !immer&&zu&&u<=hm&&(gs[i]||fr.length)?0:[u,zeile(u,'🕌',t,gs[i],'pstep',gB.id,i,' gz')]}).filter(Boolean):[],
  zl=(kl?klListe(d,{...o,st:{}},1):'')+[...(kl?pins(d):a.filter(b=>!(zu&&vb(b)))).map(b=>[b.start||'',P(b)]),...gbz,...mz.map(x=>[x.zeit,zeile(x.zeit,esc(aEmo(x)),x.text,x.done,'tick',x.id,0,' gz az')])].sort((x,y)=>x[0]<y[0]?-1:x[0]>y[0]?1:0).map(x=>x[1]).join('');
 paint($('wp'),(N&&!istFrei(d)?`<div class="tkz"><span>${k===N?'Alles geschafft':`${k} von ${N} geschafft`}</span>${bal(d)}</div>`:'')+(kl?`<p class="nx kh">${jz?'Heute':'An diesem Tag'} zählt nur das Nötigste.</p>`:'')+(istFrei(d)?`<p class="ib nix"><em aria-hidden="true">🌿</em>${nixT(d)}</p>`:'')+(!kl&&fr.length?btn('fru','dall',dayAll?'Früheres zuklappen':`Früher am Tag: ${fr.filter(b=>q[b.id]).length} von ${fr.length} geschafft`,` aria-expanded="${dayAll}"`):'')+(zl?`<ul class="il gross">${zl}</ul>`:'')+(oz.length?`<p class="dgh auh">${jz?'Aufgaben für heute':'Aufgaben an diesem Tag'}</p>${ul(oz,{date:jz,l:1})}`:'')+`<div class="row fus">${fuss(d,'soft')}</div>`)}
/* Alle sieben Tage, immer nebeneinander. Am iPhone eine schmale Spalte pro Tag mit bunten Emojis für Geschafftes, sonst jeder Punkt zum Abhaken */
function dWoche(){$('wtl').hidden=$('wp').hidden=true;$('wpw').hidden=false;
 const T=today(),hm=uhrz(),m=add(monday(),wo*7),W=$('wpw'),ph=hy.matches;if(W.children.length!==7||W.dataset.k!==String(ph)){W.dataset.k=ph;W.innerHTML='<div></div>'.repeat(7)}
 WD.forEach((w,i)=>{const d=ymd(add(m,i)),c=W.children[i],D=day(d),q=D.p||{},[k,N]=zahl(d),a=ohneG(d),o={q,v:d,T,hm,w:1},f=istFrei(d),au=aufD(d),e=(t,on)=>`<i class="${on?'on':''}">${esc(t)}</i>`;c.dataset.tag=d;c.className=(ph?'w wtg ':'')+(d===T?'td':'')+(N&&k===N&&!f?' voll':'');
  if(ph)paint(c,`<button data-a="wtag" data-day="${d}" aria-label="${esc(long(d))} ansehen, ${f?'frei':`${k} von ${N} geschafft`}${au.length?`, ${au.length===1?'eine Aufgabe':au.length+' Aufgaben'}`:''}"><span class="wd">${w}<b>${pd(d).getDate()}</b></span>${f?'':bal(d)}${D.kl?'<small class="wkl">klein</small>':''}<span class="wx" aria-hidden="true">${D.kl?KS().map((s,n)=>e(emo({text:s},'🌱'),(D.ks||{})[n])).join(''):''}${f?e('🌿',1):(D.kl?pins(d):a).map(b=>e(emo(b,'🕐'),q[b.id])).join('')}${au.length?'<u></u>'+au.map(x=>e(aEmo(x),x.done)).join(''):''}</span></button>`);
  else paint(c,`<div class="wt"><button data-a="wtag" data-day="${d}" aria-label="${esc(long(d))} groß ansehen"><h2>${w} ${pd(d).getDate()}</h2></button><span class="ct">${f?'':k+'/'+N}</span></div>${bal(d)}`+(f?'<p class="ib nix"><em aria-hidden="true">🌿</em>frei</p>':'')+(D.kl?'<p class="nx kh">Kleiner Tag</p>':'')+`<ul class="il">${D.kl?klListe(d,{...o,st:{}}):a.map(b=>punkt(b,{...o,st:(D.s||{})[b.id]||{}})).join('')}</ul>${au.length?`<div class="wau"><b>Aufgaben</b>${au.map(x=>ln('tick',x.id,x.done,nm(x),x.zeit?esc(x.zeit)+' Uhr':'')).join('')}</div>`:''}<div class="fuw">${fuss(d,'txt')}</div>`)})}
function dHab(){neZeig();if(OM&&omF===kF())return;const m=add(monday(),wk*7),ds=[...Array(7)].map((_,i)=>ymd(add(m,i))),T=today();$('wkt').textContent=wk?`${sh(ds[0])} bis ${sh(ds[6])}`:'Diese Woche';$('wkn').disabled=wk>=0;$('wkn').style.opacity=wk>=0?.35:1;
 const H=habO();paint($('habs'),H.length?gelegt(reihum(H.map(x=>{const c=hDays(x,ds[0],ds[6]),g=+x.goal||1,au=x.auto==='journal'||x.auto==='water';return[x.id,`<div class="w"><div class="wh"><h3><button data-a="edit" data-id="${esc(x.id)}">${em(x)}<span>${esc(x.text)}</span></button></h3><span class="ct">${c} von ${g}</span></div><div class="hw">${ds.map((d,i)=>`<button data-a="hab" data-id="${esc(x.id)}" data-day="${d}"${d>T||au?' disabled':''} aria-pressed="${hOn(x,d)}" class="${d===T?'td':''}" aria-label="${esc(x.text)}, ${esc(long(d))}">${WD[i]}<i>${HK}</i></button>`).join('')}</div></div>`,x.text]}))):leerT('Noch keine Routine angelegt.'))}

/* Leben. Zu einem Bereich gehören seine Listen samt Schritten, Zeitplan und Unterlisten */
const gp=g=>{const L=new Set([g,...KI(g)].flatMap(gLs)),a=aufg().filter(x=>L.has(x.list));return[a.filter(x=>x.done).length,a.length]},zielP=g=>{const p=g.phases||[];return p.find(f=>/abgabe/i.test(f.t))||p[p.length-1]||null};
const rate=(o,p)=>`<div class="sl" style="--h:${hue(o)}"><input type="range" min="1" max="10" id="${p}${esc(o.id)}" data-w="${esc(o.id)}" value="${+o.v||5}" aria-label="Zufriedenheit: ${esc(o.text)}" style="--v:${+o.v||5}${o.v?'':';opacity:.45'}"><output>${+o.v||'–'}</output></div>`;
/* Was in einem Bereich offen ist: erst was in den nächsten sieben Tagen fällig ist, dann der laufende Abschnitt, Schritte, Zählbares und der Rest */
function offen(x){const bald=ymd(add(new Date(),7)),L=new Set([x,...KI(x).filter(k=>!k.compact)].flatMap(gLs)),a=aufg().filter(p=>dran(p)&&L.has(p.list)),t1=srtL(a.filter(p=>p.date&&p.date<=bald)),r=a.filter(p=>!t1.includes(p)),z=p=>[p.id,nk(p),p.date?esc(nice(p.date))+(p.zeit?', '+esc(p.zeit)+' Uhr':''):''];
 return[...t1.map(z),...r.filter(p=>p.ph!==undefined).map(z),...r.filter(p=>p.g&&p.ph===undefined&&!p.date).map(z),...KI(x).filter(k=>k.compact).flatMap(k=>{const s=punkte(k),n=s.find(p=>!p.done);return n?[[n.id,nm(n),`${s.filter(p=>p.done).length} von ${s.length}`]]:[]}),...srtL(r.filter(p=>p.ph===undefined&&(!p.g||p.date))).map(z)]}
function dGoal(){neZeig();if(OM&&omF===kF())return;const n=hy.matches?2:3,sz=({h:1,t:2,m:3})[gk()],ga=AR(),sp=[...Array(Math.min(sz,Math.max(1,ga.length)))].map(()=>[]);ga.map(x=>{const[d,N]=gp(x),o=offen(x),i=esc(x.id);return`<div class="w at"><button class="atk" data-a="togoal" data-id="${i}"><em aria-hidden="true">${esc(emo(x))}</em><span><b>${esc(x.text)}</b><small>${N?`${d} von ${N} geschafft`:esc(x.desc||'noch nichts eingetragen')}</small></span></button>${N?`<span class="bar"><i style="width:${d/N*100}%"></i></span>`:''}${o.slice(0,n).map(([id,t,s])=>ln('lhak',id,false,t,s)).join('')}${o.length>n?btn('txt mehr','togoal',`und ${o.length-n} mehr`,` data-id="${i}"`):N?'':btn('txt mehr','zneu','Ersten Punkt eintragen',` data-id="${i}"`)}</div>`}).forEach((h,i)=>sp[i%sp.length].push([ga[i].id,h,ga[i].text]));paint($('goals'),ga.length?gelegt(sp):leerT('Noch kein Bereich.'));hd('w-rad','🧭','Lebensrad');wheel()}
/* Eigene Seite für einen Lebensbereich. Seine Listen heißen hier genauso wie unter „Listen“ und zeigen dasselbe */
const plusF=(w,q)=>`<form class="add" data-f="zplus" data-w="${esc(w)}"><input id="zp|${esc(w)}" data-d placeholder="${q}" aria-label="${q}" autocomplete="off"><button class="plus" aria-label="Hinzufügen"></button></form>`;
/* Ein Satz mit Zeilen, die mit einem Strich anfangen, wird zu einer kleinen Aufzählung */
const satz=t=>{const z=t.split('\n').map(s=>s.trim()).filter(Boolean),m=/^[-–•*]\s+/;return z.length>1&&z.every(s=>m.test(s))?`<span class="pkte">${z.map(s=>`<span>${esc(s.replace(m,''))}</span>`).join('')}</span>`:esc(t.replace(z.length===1?m:/$^/,''))};
function dZiel(){const x=isT();if(rg||(OM&&omF===kF()))return;const ak=document.activeElement,drin=$('zp').contains(ak);if(drin&&(ak.dataset.gn||(ak.dataset.zf&&!zNeu)))return;zNeu=false;$('zp').dataset.b=bea?'1':'';if(bea)return dZb(x);
 const T=today(),i=esc(x.id),ph=x.phases||[],pn=phNow(x),[d,N]=gp(x),pk='ph'+x.id,fo=(ak||{}).id||'',LE=listen(),P=punkte(x).filter(p=>p.ph!==undefined);
 const last=zielP(x),left=last?Math.round((pd(last.to)-pd(T))/864e5):-1;let nb=null;for(let k=0;k<14&&!nb;k++){const dd=ymd(add(new Date(),k)),hm=uhrz(),b=plan(dd).find(b=>b.goal===x.id&&b.start&&!b.pin&&!(day(dd).p||{})[b.id]&&(k||b.end>hm));if(b)nb=[dd,b]}
 const top=`<div class="w top"><button class="tem" data-a="gemo" data-id="${i}" aria-label="Emoji ändern">${esc(emo(x))}</button><h1><button data-a="zed" data-w="${i}|text">${esc(x.text)}</button></h1><button class="zd" data-a="zed" data-w="${i}|desc">${x.desc?satz(x.desc):'Worum geht es?'}</button>${N||left>=0?`<div class="tn">${N?num(Math.round(d/N*100)+' %',`${d} von ${N}`):''}${left>=0?`<button class="num" data-a="zed" data-w="${i}|phases|${ph.indexOf(last)}|to"><b class="d">${left}</b>${left===1?'Tag':'Tage'} bis ${esc(sh(last.to))}</button>`:''}</div>`:''}${nb?`<button class="tz" data-a="wtag" data-day="${nb[0]}">Nächster Termin: ${nm(nb[1])}, ${nb[0]===T?'heute':nice(nb[0])==='Morgen'?'morgen':esc(nice(nb[0]))} um ${esc(nb[1].start)}</button>`:''}</div>`;
 const karte=l=>{const n=aufg().filter(p=>p.list===l&&dran(p)).length;return wa(esc(LE.get(l)||'📋'),esc(l),n?n+' offen':'',liste(l,'z',l===gL(x)?x.id:''),` data-a="led" data-l="${esc(l)}"`)},ll=gLs(x),[erst,...mehr]=ll.map((l,n)=>[n?'l:'+encodeURIComponent(l).replace(/~/g,'%7E'):'eig',karte(l),l]);
 const kids=KI(x).map(k=>{const q=aufg().filter(p=>p.list===gL(k));return wa(esc(emo(k)),esc(k.text),q.length?`${q.filter(a=>a.done).length} von ${q.length}`:'',(k.desc?`<p class="mut zk" style="padding:8px 4px 0">${satz(k.desc)}</p>`:'')+liste(gL(k),'z',k.id),` data-a="zed" data-w="${esc(k.id)}|text"`)}).map((h,n)=>['k:'+KI(x)[n].id,h,KI(x)[n].text]);
 const hb=habO().filter(h=>h.area===x.id),rout=hb.length?wa('🔁','Routinen','',`<ul class="fl">${hb.map(hr).join('')}</ul>`):'',zu=wa('🙂','Zufriedenheit','',rate(x,'az-'));
 const time=ph.length?wa('🗓️','Zeitplan','',ph.map((g,p)=>acc(pk,'p'+p,`<span class="phs">${(g.steps||[]).length&&g.steps.every(a=>a.d)?'✅ ':p===pn?'📍 ':''}${esc(g.t)}<small>${esc(sh(g.from))} bis ${esc(sh(g.to))}</small></span>`,(g.steps||[]).filter(a=>a.d).length+'/'+(g.steps||[]).length,()=>reihe(P.filter(a=>a.ph===p))+plusF(`${x.id}|phases|${p}|steps`,'Neuer Punkt')+btn('txt','zed','Name und Datum ändern',` data-w="${i}|phases|${p}|t" style="padding:0 4px"`))).join('')+btn('chp plu','zphase','Neuer Abschnitt',` data-id="${i}" style="margin-top:10px"`)):'';
 const note=wa('📝','Notizen','',`<textarea id="gn-${i}" data-gn="${i}" rows="5" style="margin-top:11px" aria-label="Notizen zu ${esc(x.text)}" placeholder="Gedanken, Links, offene Fragen">${esc(x.note||'')}</textarea>`);
 const K=(k,h,t)=>h?[[k,h,t]]:[],To=K('top',top,'Kopf'),Ro=K('rout',rout,'Routinen'),Zu=K('zu',zu,'Zufriedenheit'),Ti=K('time',time,'Zeitplan'),No=K('note',note,'Notizen'),E=[erst];
 paint($('zp'),gelegt(hy.matches?[[...To,...E,...Ro,...mehr,...kids,...Ti,...Zu,...No]]:!ph.length?[[...To,...Zu,...No],[...Ro,...E,...mehr,...kids]]:mq.matches?[[...To,...E,...Zu,...No],[...mehr,...Ti,...kids,...Ro]]:[[...To,...E],[...mehr,...kids,...Ro,...Zu,...No],[...Ti]]));if(fo.startsWith('az-')&&$(fo))$(fo).focus({preventScroll:true})}
const zSp=(sp,k='')=>`<div class="zg${sp.length>2?' tr':''}${k}">${sp.map(c=>`<div>${c.join('')}</div>`).join('')}</div>`;
/* Alles auf einmal änderbar. Der Pfad in data-zf sagt, wo ein Feld hingehört: „ziel1|phases|0|steps|2“ */
const fe=(p,w,q,k='')=>`<textarea class="fe${k}" id="zf|${esc(p)}" data-zf="${esc(p)}" rows="1" placeholder="${q}" aria-label="${q}">${esc(w||'')}</textarea>`,fx=(w,l)=>`<button type="button" class="x" data-a="zweg" data-w="${esc(w)}" aria-label="${esc(l)} löschen">×</button>`,
 fsl=(w,a,q)=>`<ul class="fl">${a.map((s,n)=>`<li class="f fb">${fe(w+'|'+n,s.t,'Punkt')}${fx(w+'|'+n,s.t)}</li>`).join('')}</ul>${plusF(w,q)}`;
/* Alle offenen Punkte einer Liste als Felder, egal ob sie beim Bereich oder als Aufgabe gespeichert sind */
const felder=(l,g,q)=>{const t=[...all('task').filter(t=>!t.done&&(t.list||'')===l).map(t=>[t.id+'|text',t.id,t.text]),...(g&&gL(g)===l?(g.steps||[]).map((s,n)=>[`${g.id}|steps|${n}`,`${g.id}|steps|${n}`,s.t]):[])];return(t.length?`<ul class="fl">${t.map(([p,w,s])=>`<li class="f fb">${fe(p,s,'Punkt')}${fx(w,s)}</li>`).join('')}</ul>`:'')+lfo(l,'b',q,g&&gL(g)===l?g.id:'')};
function dZb(x){const i=esc(x.id),ph=x.phases||[],L=x.lists||[],w=(t,b,c='')=>`<div class="w bw">${t?`<div class="wh"><h3>${t}</h3>${c}</div>`:''}${b}</div>`,lab=(l,b)=>`<label class="fl2">${l}${b}</label>`;
 const kopf=w('',`<div class="en2"><button class="eb2" data-a="gemo" data-id="${i}" aria-label="Emoji ändern">${esc(emo(x))}</button>${fe(x.id+'|text',x.text,'Name',' gr2')}</div>${lab('Worum geht es?',fe(x.id+'|desc',x.desc,'Ein Satz dazu',' lang'))}${ph.length?lab('Überschrift der Liste, auch auf „Heute“',fe(x.id+'|sub',x.sub,esc(gL(x)))):''}`);
 const LE=listen(),eig=gL(x),ls=[...LE].filter(([l])=>l&&l!==eig&&(L.includes(l)||!all('goal').some(g=>g!==x&&gL(g)===l))),lists=ls.length?w('Weitere Listen in diesem Bereich',`<div class="chs" style="margin-top:10px">${ls.map(([l,e])=>`<button type="button" class="chp" data-a="zliste" data-id="${i}" data-l="${esc(l)}" aria-pressed="${L.includes(l)}"><em aria-hidden="true">${e}</em>${esc(l)}</button>`).join('')}</div>`):'';
 const steps=gLs(x).map(l=>w(`<em aria-hidden="true">${esc(LE.get(l)||'📋')}</em><span>${esc(l)}</span>`,felder(l,x,'Neuer Punkt'),btn('txt','led','Umbenennen',` data-l="${esc(l)}" style="min-height:32px"`))).join('');
 const kids=KI(x).map(k=>{const e=esc(k.id),q=k.steps||[];return w('',`<div class="en2"><button class="eb2" data-a="gemo" data-id="${e}" aria-label="Emoji ändern">${esc(emo(k))}</button>${fe(k.id+'|text',k.text,'Name',' gr2')}</div>${lab('Worum geht es?',fe(k.id+'|desc',k.desc,'Ein Satz dazu',' lang'))}${k.compact?lab('Wie viele?',`<input type="number" min="1" max="60" inputmode="numeric" id="zf|${e}|anzahl" data-zf="${e}|anzahl" value="${q.length}">`):felder(gL(k),k,'Neuer Punkt')}<div class="row sp">${btn('txt','zkreis',k.compact?'Lieber als Liste':'Lieber Kreise zum Abzählen',` data-id="${e}"`)}${btn('txt wa','zkweg','Löschen',` data-id="${e}"`)}</div>`)}).join('');
 const zeit=w('Zeitplan',(ph.length?'':leerT('Gut für alles mit einem Enddatum.'))+`<div class="phg">${ph.map((g,p)=>{const q=`${x.id}|phases|${p}`;return`<div class="phb">${fe(q+'|t',g.t,'Name des Abschnitts',' gr2')}<div class="row nw">${[['from','Von'],['to','Bis']].map(([k,l])=>`<label class="fl2">${l}<input type="date" id="zf|${esc(q)}|${k}" data-zf="${esc(q)}|${k}" value="${esc(g[k]||'')}"></label>`).join('')}</div>${fsl(q+'|steps',g.steps||[],'Neuer Punkt')}${btn('txt wa','zweg','Abschnitt löschen',` data-w="${esc(q)}"`)}</div>`}).join('')}</div>`+btn('chp plu','zphase','Neuer Abschnitt',` data-id="${i}" style="justify-self:start"`));
 const mehr=`<div class="row">${btn('chp plu','zkind','Neue Unterliste',` data-id="${i}"`)}${btn('chp plu','zrout','Neue Routine',` data-id="${i}"`)}</div>`,ende=btn('soft wa','zbweg','Bereich löschen',` data-id="${i}" style="justify-self:start"`);
 paint($('zp'),zSp(hy.matches?[[kopf,steps,kids,mehr,zeit,lists,ende]]:[[kopf,steps,kids,mehr,lists,ende],[zeit]],ph.length?' zb':''));$('zp').querySelectorAll('.fe').forEach(wachs)}
/* Felder wachsen mit dem Text */
const wachs=e=>{e.style.height='auto';e.style.height=e.scrollHeight+'px'};
