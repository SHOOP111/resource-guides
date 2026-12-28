/*!
 * az-resource-guide/assets/guide.7b33d8f6fb.js | coreymcdaniel.com
 * Author: Corey McDaniel | https://coreymcdaniel.com
 * Copyright (c) 2026 Corey McDaniel | See LICENSE
 */

const CAT={"Food Pantries": "🥫", "Free Meals": "🍲", "Libraries (Warm & Cool Places)": "📚", "Senior Centers & Meals": "👵", "SNAP & Benefits Offices": "📝", "Day Centers & Showers": "🚿", "Youth Drop-In Centers": "🧑", "Health & Crisis": "🩺", "Jobs & Learning": "💼", "ID & Reentry Help": "🪪", "Legal Help": "⚖️", "Safety & Abuse": "🛡️", "Shelter & Outreach": "🛏️", "Pets": "🐾", "Families & Babies": "🍼", "New Jersey Food & Meals": "🗽", "Health & Food": "🩺", "Housing & Shelter": "🏠", "State & Other Assistance": "🏛️", "Free Classes & Certificates": "🎓", "Business, Funding & Credit": "📈", "Free Services & Apps": "🆓", "Low-Cost Deals": "💲", "Home Network Security": "🔒", "Local": "📍", "Learning": "🎓", "Entertainment": "🍿", "Assistance": "🤲", "Money": "💰", "Self-hosted": "🏠", "Business": "💼", "Food": "🍽️", "Community": "🏘️", "Productivity": "🗂️", "Design": "🎨", "Security": "🔒", "GitHub/Lists": "📜", "Web": "🌐", "AI": "🤖", "Automation": "⚙️", "Travel": "✈️", "Shopping": "🛒", "Bills": "🧾", "Health": "❤️", "Warm Up & Cool Off": "🌡️", "Benefits & Bills": "📝", "Showers, Laundry & Clothing": "🚿", "Jobs & Veterans": "💼"}, NEEDL={"food": "Food today", "sleep": "A place to sleep", "temp": "Warm up or cool off", "clean": "Shower, laundry or clothes", "health": "See a doctor or dentist", "bills": "Help paying bills", "id": "Phone, ID or mail", "job": "Find a job", "safe": "I don't feel safe", "pets": "Food for my pet"}, FORM_URL="https://forms.coreymcdaniel.com/f/contact", TS_KEY="0x4AAAAAAGO8x-1GqA8GBaR8", GUIDE="Arizona Resource Guide", TZ="America/Phoenix", HEAT=[5,9], MON=["", "Jan.", "Feb.", "March", "April", "May", "June", "July", "Aug.", "Sept.", "Oct.", "Nov.", "Dec."];

const PAGE_LANG=(document.documentElement.lang||'en').slice(0,2);
const UI={
es:{
 cats:{"Food Pantries":"Despensas de alimentos","Free Meals":"Comidas gratis","Libraries (Warm & Cool Places)":"Bibliotecas (lugares para calentarse y refrescarse)","Health & Crisis":"Salud y crisis","Jobs & Learning":"Empleo y aprendizaje","Legal Help":"Ayuda legal","Safety & Abuse":"Seguridad y abuso","Shelter & Outreach":"Refugio y alcance comunitario","Pets":"Mascotas","Health & Food":"Salud y comida","Housing & Shelter":"Vivienda y refugio","State & Other Assistance":"Asistencia estatal y otra ayuda","Free Classes & Certificates":"Clases y certificados gratis","Business, Funding & Credit":"Negocios, financiamiento y crédito","Free Services & Apps":"Servicios y apps gratis","Low-Cost Deals":"Ofertas de bajo costo","Home Network Security":"Seguridad de la red de casa","Local":"Local","Learning":"Aprendizaje","Entertainment":"Entretenimiento","Assistance":"Asistencia","Money":"Dinero","Self-hosted":"Autoalojado","Business":"Negocios","Food":"Comida","Community":"Comunidad","Productivity":"Productividad","Design":"Diseño","Security":"Seguridad","GitHub/Lists":"GitHub/Listas","Web":"Web","AI":"IA","Automation":"Automatización","Travel":"Viajes","Shopping":"Compras","Bills":"Facturas","Health":"Salud","Warm Up & Cool Off":"Calentarse y refrescarse","Benefits & Bills":"Beneficios y cuentas","Showers, Laundry & Clothing":"Duchas, lavandería y ropa","Jobs & Veterans":"Empleo y veteranos"},
 needs:{food:"Comida hoy",sleep:"Un lugar para dormir",temp:"Calentarme o refrescarme",clean:"Ducha, lavandería o ropa",health:"Ver a un médico o dentista",bills:"Ayuda para pagar cuentas",id:"Teléfono, identificación o correo",job:"Buscar trabajo",safe:"No me siento a salvo",pets:"Comida para mi mascota"},
 days:["dom.","lun.","mar.","mié.","jue.","vie.","sáb."],
 allTopics:"⭐ Todos los temas", all:"Todas",
 seasonMay:"Cerrado por temporada · vuelve a abrir el 1 de mayo",
 seasonNov:"Cerrado por temporada · vuelve a abrir el 1 de noviembre",
 open24:"Abierto 24 horas", openNow:"Abierto ahora",
 closesSoon:" · cierra pronto, ", until:" · hasta ",
 closedOpens:"Cerrado · abre ", today:"hoy", tomorrow:"mañana", closed:"Cerrado",
 ow:{"Answering 24/7":"Atiende 24/7","Intake open":"Ingreso abierto"},
 showingOf:(v,k)=>"Mostrando "+v+" de "+k+" lugares",
 showing:(k)=>"Mostrando "+k+" "+(k==1?"elemento":"elementos"),
 more:(n)=>"Mostrar "+n+" lugares más",
 helpFor:"Mostrando ayuda para: ", openOnly:"Solo abiertos ahora",
 send:"ENVIAR", sending:"Enviando…",
 sizes:["Normal","Grande","Muy grande"],
 textSize:(name,bigger)=>"Tamaño del texto: "+name+". Toca para "+(bigger?"agrandar el texto":"volver al tamaño normal"),
 dark:"🌙 Modo oscuro", light:"☀️ Modo claro",
 switchTo:(mode)=>"Cambiar al modo "+(mode==="dark"?"oscuro":"claro"),
 err:{rate_limited:"Demasiados mensajes en poco tiempo. Espera unos minutos e inténtalo de nuevo.",daily_cap:"El buzón de mensajes está lleno por hoy. Inténtalo de nuevo mañana.",captcha_failed:"La verificación de seguridad no terminó. Espera un momento y presiona ENVIAR otra vez.",too_fast:"Eso fue muy rápido. Espera unos segundos y presiona ENVIAR otra vez.",validation_failed:"Agrega algunos detalles más (y tu correo) y presiona ENVIAR otra vez.",origin_not_allowed:"El envío solo funciona en coreymcdaniel.com.",form_not_found:"El servicio de mensajes no está disponible en este momento. Inténtalo más tarde.",blocked:"No se pudo enviar este mensaje."},
 needChoice:"Elige una opción o escribe algunos detalles, y luego presiona ENVIAR.",
 badEmail:"Revisa tu correo electrónico, o déjalo vacío.",
 thanks:"Gracias, tu mensaje ha sido enviado",
 fail:"Lo sentimos, no se pudo enviar tu mensaje. Inténtalo de nuevo en unos minutos.",
 failNet:"Lo sentimos, no se pudo enviar tu mensaje. Revisa tu conexión a internet e inténtalo de nuevo."
},
ru:{
 cats:{"Food Pantries":"Пункты выдачи продуктов","Free Meals":"Бесплатное питание","Libraries (Warm & Cool Places)":"Библиотеки (места, где можно согреться и охладиться)","Health & Crisis":"Здоровье и кризисные ситуации","Jobs & Learning":"Работа и обучение","Legal Help":"Юридическая помощь","Safety & Abuse":"Безопасность и насилие","Shelter & Outreach":"Приют и выездная помощь","Pets":"Питомцы","Health & Food":"Здоровье и еда","Housing & Shelter":"Жильё и приют","State & Other Assistance":"Государственная и другая помощь","Free Classes & Certificates":"Бесплатные курсы и сертификаты","Business, Funding & Credit":"Бизнес, финансирование и кредит","Free Services & Apps":"Бесплатные сервисы и приложения","Low-Cost Deals":"Недорогие предложения","Home Network Security":"Безопасность домашней сети","Local":"Местное","Learning":"Обучение","Entertainment":"Развлечения","Assistance":"Помощь","Money":"Деньги","Self-hosted":"На своём сервере","Business":"Бизнес","Food":"Еда","Community":"Сообщество","Productivity":"Продуктивность","Design":"Дизайн","Security":"Безопасность","GitHub/Lists":"GitHub/Списки","Web":"Веб","AI":"ИИ","Automation":"Автоматизация","Travel":"Путешествия","Shopping":"Покупки","Bills":"Счета","Health":"Здоровье","Warm Up & Cool Off":"Согреться и охладиться","Benefits & Bills":"Пособия и счета","Showers, Laundry & Clothing":"Душ, стирка и одежда","Jobs & Veterans":"Работа и ветераны"},
 needs:{food:"Еда сегодня",sleep:"Место для ночлега",temp:"Согреться или охладиться",clean:"Душ, стирка или одежда",health:"Попасть к врачу или стоматологу",bills:"Помощь с оплатой счетов",id:"Телефон, удостоверение личности или почта",job:"Найти работу",safe:"Я не чувствую себя в безопасности",pets:"Корм для моего питомца"},
 days:["вс.","пн.","вт.","ср.","чт.","пт.","сб."],
 allTopics:"⭐ Все темы", all:"Все",
 seasonMay:"Закрыто на сезон · откроется 1 мая",
 seasonNov:"Закрыто на сезон · откроется 1 ноября",
 open24:"Открыто 24 часа", openNow:"Открыто сейчас",
 closesSoon:" · скоро закроется, ", until:" · до ",
 closedOpens:"Закрыто · откроется ", today:"сегодня", tomorrow:"завтра", closed:"Закрыто",
 ow:{"Answering 24/7":"Отвечают круглосуточно","Intake open":"Приём открыт"},
 showingOf:(v,k)=>"Показано "+v+" из "+k+" мест",
 showing:(k)=>"Показано: "+k,
 more:(n)=>"Показать ещё "+n+" мест",
 helpFor:"Показана помощь: ", openOnly:"Только открытые сейчас",
 send:"ОТПРАВИТЬ", sending:"Отправка…",
 sizes:["Обычный","Крупный","Очень крупный"],
 textSize:(name,bigger)=>"Размер текста: "+name+". Нажмите, чтобы "+(bigger?"увеличить текст":"вернуть обычный размер"),
 dark:"🌙 Тёмная тема", light:"☀️ Светлая тема",
 switchTo:(mode)=>"Переключить на "+(mode==="dark"?"тёмную":"светлую")+" тему",
 err:{rate_limited:"Слишком много сообщений за короткое время. Подождите несколько минут и попробуйте снова.",daily_cap:"Ящик сообщений на сегодня заполнен. Попробуйте снова завтра.",captcha_failed:"Проверка безопасности не завершилась. Подождите немного и снова нажмите ОТПРАВИТЬ.",too_fast:"Это было очень быстро. Подождите несколько секунд и снова нажмите ОТПРАВИТЬ.",validation_failed:"Добавьте ещё немного подробностей (и свою электронную почту) и снова нажмите ОТПРАВИТЬ.",origin_not_allowed:"Отправка работает только на coreymcdaniel.com.",form_not_found:"Служба сообщений сейчас недоступна. Попробуйте позже.",blocked:"Это сообщение не удалось отправить."},
 needChoice:"Выберите запись или напишите несколько подробностей, затем нажмите ОТПРАВИТЬ.",
 badEmail:"Проверьте адрес электронной почты или оставьте поле пустым.",
 thanks:"Спасибо, ваше сообщение отправлено",
 fail:"К сожалению, ваше сообщение не удалось отправить. Попробуйте снова через несколько минут.",
 failNet:"К сожалению, ваше сообщение не удалось отправить. Проверьте подключение к интернету и попробуйте снова."
}
};
const L=UI[PAGE_LANG]||null;
const catLabel=c=>L&&L.cats[c]?L.cats[c]:c;
const owLabel=s=>L&&L.ow[s]?L.ow[s]:s;
const dayLabel=d=>L?L.days[d]:DN[d];
let T='help',C='',N='',O=false,LIM=40;
const $=id=>document.getElementById(id);
/* ---- local time + open/closed labels ---- */
const DN=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
function nowLocal(){const p=new Intl.DateTimeFormat('en-US',{timeZone:TZ,weekday:'short',hour:'numeric',minute:'numeric',hourCycle:'h23',month:'numeric',day:'numeric'}).formatToParts(new Date());
 const g=t=>p.find(x=>x.type==t).value;return {d:DN.indexOf(g('weekday')),m:(+g('hour'))*60+(+g('minute')),mo:+g('month')}}
const inHeat=n=>n.mo>=HEAT[0]&&n.mo<=HEAT[1], inWinter=n=>n.mo>=11||n.mo<=3;
function fmt(m){let h=Math.floor(m/60),mm=m%60,ap=h>=12?'p.m.':'a.m.';h=h%12||12;return h+(mm?':'+String(mm).padStart(2,'0'):'')+' '+ap}
function status(el,n){const oh=el.dataset.oh?JSON.parse(el.dataset.oh):null;
 if(el.dataset.season&&!inHeat(n))return {open:false,txt:L?L.seasonMay:'Closed for the season · reopens '+MON[HEAT[0]]+' 1'};
 if(el.dataset.wseason&&!inWinter(n))return {open:false,txt:L?L.seasonNov:'Closed for the season · reopens Nov. 1'};
 if(!oh)return null;
 if(oh.a)return {open:true,txt:el.dataset.ow?owLabel(el.dataset.ow):(L?L.open24:'Open 24 hours')};
 const now=oh.w.find(w=>w[0]==n.d&&n.m>=w[1]&&n.m<w[2]);
 if(now){const left=now[2]-n.m;return {open:true,txt:(el.dataset.ow?owLabel(el.dataset.ow):(L?L.openNow:'Open now'))+(left<=30?(L?L.closesSoon:' · closes soon, ')+fmt(now[2]):(L?L.until:' · until ')+fmt(now[2]))}}
 for(let k=0;k<8;k++){const d=(n.d+k)%7;const c=oh.w.filter(w=>w[0]==d&&(k>0||w[1]>n.m)).sort((a,b)=>a[1]-b[1])[0];
  if(c)return {open:false,txt:(L?L.closedOpens:'Closed · opens ')+(k==0?(L?L.today:'today'):k==1?(L?L.tomorrow:'tomorrow'):dayLabel(d))+' '+fmt(c[1])}}
 return {open:false,txt:L?L.closed:'Closed'}}
function tick(){const n=nowLocal();
 document.querySelectorAll('#sec-help .item').forEach(el=>{const s=status(el,n),b=el.querySelector('.status');
  el.dataset.open=s&&s.open?'1':'0';if(!s){b.hidden=true;return}b.hidden=false;b.textContent=(s.open?'● ':'○ ')+s.txt;b.className='status '+(s.open?'is-open':'is-closed')});
 $('winternote').hidden=!inWinter(n);$('heatnote').hidden=!inHeat(n);if(O)r()}
/* ---- tabs, categories, needs, search ---- */
function show(t,keep){T=t;C='';if(!keep){N='';O=false};$('q').value='';
 LIM=40;['help','free','cheap','dir'].forEach(k=>{$('tab-'+k).setAttribute('aria-selected',k==t);$('sec-'+k).hidden=k!=t});
 $('helptools').hidden=t!='help';
 const n={},order=[];$('sec-'+t).querySelectorAll('.item').forEach(i=>{const c=i.dataset.cat;if(!(c in n))order.push(c);n[c]=(n[c]||0)+1});
 const cats=(t=='help'||t=='dir')?order:order.slice().sort();
 {const box=$('chips');box.textContent='';const mk=(c,label,on)=>{const b=document.createElement('button');b.type='button';b.setAttribute('aria-pressed',on?'true':'false');b.dataset.c=c;b.textContent=label;box.appendChild(b)};
 mk('',L?L.allTopics:'⭐ All topics',true);cats.forEach(c=>mk(c,`${CAT[c]||'⭐'} ${catLabel(c)} (${n[c]})`,false))}
 $('chips').querySelectorAll('button').forEach(b=>b.onclick=()=>{C=b.dataset.c;$('chips').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x==b));$('catname').textContent=C?catLabel(C):(L?L.all:'All');$('cats').open=false;r()});
 $('catname').textContent=L?L.all:'All';
 r()}
function r(){const s=$('q').value.toLowerCase().trim();let k=0,v=0;const cap=T=='dir'&&!s;
 $('sec-'+T).querySelectorAll('.item').forEach(i=>{const ok=(!C||i.dataset.cat==C)&&(!N||(i.dataset.needs||'').split(' ').includes(N))&&(!O||i.dataset.open=='1')&&i.textContent.toLowerCase().includes(s);if(ok)k++;const vis=ok&&(!cap||k<=LIM);i.hidden=!vis;if(vis)v++});
 $('count').textContent=v<k?(L?L.showingOf(v,k):`Showing ${v} of ${k} places`):(L?L.showing(k):`Showing ${k} ${k==1?'item':'items'}`);$('empty').hidden=k>0;
 $('morebtn').hidden=!(v<k);if(v<k)$('morebtn').textContent=L?L.more(Math.min(100,k-v)):`Show ${Math.min(100,k-v)} more places`;
 document.querySelectorAll('.need').forEach(b=>b.setAttribute('aria-pressed',b.dataset.need==N));
 $('opennow').setAttribute('aria-pressed',O);
 $('needbar').hidden=!(N||O)||T!='help';$('needtxt').textContent=[N?(L?L.helpFor:'Showing help for: ')+(L&&L.needs[N]?L.needs[N]:NEEDL[N]):'',O?(L?L.openOnly:'Open right now only'):''].filter(Boolean).join(' · ')}
document.querySelectorAll('.need').forEach(b=>b.onclick=()=>{N=N==b.dataset.need?'':b.dataset.need;show('help',true);
 $('count').scrollIntoView({behavior:'smooth',block:'start'})});
$('needclear').onclick=()=>{N='';O=false;r()};
$('opennow').onclick=()=>{O=!O;tick();r()};
const wl=$('warmlink');if(wl)wl.onclick=ev=>{ev.preventDefault();N='temp';show('help',true);$('count').scrollIntoView({behavior:'smooth'})};
$('printbtn').onclick=()=>window.print();
document.querySelectorAll('[role=tab]').forEach(b=>b.addEventListener('click',()=>show(b.dataset.tab)));
$('q').addEventListener('input',()=>r());
$('morebtn').addEventListener('click',()=>{LIM+=100;r()});
/* ---- report a problem ---- */
document.addEventListener('click',ev=>{const a=ev.target.closest&&ev.target.closest('.reportlink');if(!a)return;ev.preventDefault();const sel=$('rp-item'),v=a.dataset.item;
 if(![...sel.options].some(o=>o.value==v)){const o=document.createElement('option');o.textContent=v;sel.appendChild(o)}sel.value=v;$('report').scrollIntoView({behavior:'smooth'});setTimeout(()=>$('rp-item').focus({preventScroll:true}),600)});
(function(){const f=$('rpform'),msg=$('rp-msg'),btn=$('rp-send'),t0=Date.now();let tsState=0,tsId=null,token='',waiters=[];
 const say=(t,ok)=>{msg.textContent=t;msg.className='rp-msg'+(ok?' ok':ok===false?' bad':'')};
 function loadTs(){if(tsState)return;tsState=1;window.__rpTs=()=>{try{tsId=window.turnstile.render('#rp-ts',{sitekey:TS_KEY,appearance:'interaction-only',theme:document.documentElement.dataset.theme=='light'?'light':'dark',action:'resource-report',
  callback:t=>{token=t;waiters.splice(0).forEach(w=>w(t))},'expired-callback':()=>{token=''},'error-callback':()=>{tsState=3;waiters.splice(0).forEach(w=>w(''))}});tsState=2}catch(e){tsState=3}};
  const sc=document.createElement('script');sc.src='https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit&onload=__rpTs';sc.async=true;sc.defer=true;sc.onerror=()=>{tsState=3;waiters.splice(0).forEach(w=>w(''))};document.head.appendChild(sc)}
 const getToken=()=>token?Promise.resolve(token):tsState==3?Promise.resolve(''):new Promise(res=>{waiters.push(res);setTimeout(()=>res(token),15000)});
 f.addEventListener('focusin',loadTs,{once:true});
 
 const ERR={rate_limited:'Too many messages in a short time. Please wait a few minutes and try again.',daily_cap:'The message box is full for today. Please try again tomorrow.',
  captcha_failed:'The security check did not finish. Please wait a moment and press SEND again.',too_fast:'That was very fast. Please wait a few seconds and press SEND again.',
  validation_failed:'Please add a few more details (and your email) and press SEND again.',origin_not_allowed:'Sending only works on coreymcdaniel.com.',
  form_not_found:'The message service is not available right now. Please try again later.',blocked:'This message could not be sent.'};
 f.addEventListener('submit',async ev=>{ev.preventDefault();if(btn.disabled)return;
  if($('rp-website').value||$('rp-gotcha').value)return;
  const item=$('rp-item').value,type=(f.querySelector('input[name=rp-type]:checked')||{}).value||'Something else',det=$('rp-details').value.trim().slice(0,1000),em=$('rp-email').value.trim().slice(0,200);
  if(!item&&!det){say('Please choose a listing or write a few details, then press SEND.',false);$('rp-item').focus();return}
  if(em&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)){say('Please check your email address, or leave it empty.',false);$('rp-email').focus();return}
  btn.disabled=true;btn.textContent=L?L.sending:'Sending…';say('');loadTs();
  const tk=await getToken();
  const message=['Resource guide report: '+GUIDE,'Listing: '+(item||'(not chosen)'),'Problem: '+type,'Details: '+(det||'(none)'),'Page: '+location.href.split('#')[0]].join('\n');
  const body={name:'Resource Guide Report',email:em,_replyto:em,_subject:GUIDE+' report: '+(item||type).slice(0,120),message,_mfm_t:String(t0),website:'',_gotcha:'','cf-turnstile-response':tk};
  try{const res=await fetch(FORM_URL,{method:'POST',mode:'cors',credentials:'omit',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(body)});
   let d={};try{d=await res.json()}catch(e){}
   if(res.ok&&d.ok){say(L?L.thanks:'Thank You, your message has been sent',true);f.reset();$('rp-item').value=''}
   else say((L&&L.err[d.error])||ERR[d.error]||(L?L.fail:'Sorry, your message could not be sent. Please try again in a few minutes.'),false)}
  catch(e){say(L?L.failNet:'Sorry, your message could not be sent. Please check your internet connection and try again.',false)}
  finally{btn.disabled=false;btn.textContent=L?L.send:'SEND';token='';try{if(tsId!==null&&window.turnstile)window.turnstile.reset(tsId)}catch(e){}}});
})();
/* ---- text size (cycles 16 → 19 → 22 → 16), theme, menus, back to top ---- */
const SIZES=[16,19,22],SNAME=['Normal','Large','Extra large'];
function curFs(){return parseInt(getComputedStyle(document.documentElement).getPropertyValue('--fs'))}
function paintFs(){let i=SIZES.indexOf(curFs());if(i<0)i=0;const name=L?L.sizes[i]:SNAME[i];$('fslab').textContent=name;
 $('fsbtn').setAttribute('aria-label',L?L.textSize(name,i<2):'Text size: '+SNAME[i]+'. Tap to '+(i<2?'make text bigger':'go back to normal size'))}
$('fsbtn').onclick=()=>{let i=SIZES.indexOf(curFs());const v=SIZES[(i+1)%SIZES.length];
 document.documentElement.style.setProperty('--fs',v+'px');try{localStorage.setItem('fs2',v)}catch(e){}paintFs()};
paintFs();
function setTheme(t){document.documentElement.dataset.theme=t;$('themebtn').textContent=t=='light'?(L?L.dark:'🌙 Dark mode'):(L?L.light:'☀️ Light mode');
 $('themebtn').setAttribute('aria-label',L?L.switchTo(t=='light'?'dark':'light'):'Switch to '+(t=='light'?'dark':'light')+' mode');try{localStorage.setItem('theme',t)}catch(e){}}
$('themebtn').onclick=()=>setTheme(document.documentElement.dataset.theme=='light'?'dark':'light');
setTheme(document.documentElement.dataset.theme||'dark');
document.addEventListener('click',ev=>{if(!$('states').contains(ev.target))$('states').open=false});
document.addEventListener('keydown',ev=>{if(ev.key=='Escape')$('states').open=false});
$('totop').addEventListener('click',()=>{window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})});
window.addEventListener('scroll',()=>$('totop').classList.toggle('show',window.scrollY>600),{passive:true});
tick();setInterval(tick,60000);
const h=location.hash.slice(1);show(h=='more-places'?'dir':h.startsWith('cheap-')?'cheap':h.startsWith('free-')?'free':'help');
if(h&&$(h)&&h!='report'){$(h).open=true;$(h).scrollIntoView()}
