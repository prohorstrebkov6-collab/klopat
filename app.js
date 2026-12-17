const TASKS = [
  "Выйди на короткую прогулку и найди три оттенка зелёного.",
  "Выпей стакан воды не спеша, глядя в окно.",
  "Сфотографируй самую необычную тень, которую заметишь.",
  "Послушай песню, которую давно не включал.",
  "Напиши короткое спасибо человеку, который тебе когда-то помог.",
  "Посмотри на облака и придумай одному из них название.",
  "Нарисуй маленький дом, в котором хотелось бы провести выходной.",
  "Попробуй сегодня новый маршрут до знакомого места — вместе со взрослым, если нужно.",
  "Узнай, как называется ближайшая к тебе улица.",
  "Поставь любимую музыку и устрой себе три минуты без телефона.",
  "Найди дома предмет, которому больше десяти лет, и вспомни его историю.",
  "Приготовь простой перекус и красиво его подай.",
  "Оставь кому-нибудь доброе сообщение без особого повода.",
  "Сделай фотографию цвета, который сегодня чаще всего встречается вокруг.",
  "Прочитай несколько страниц книги в непривычном месте.",
  "Посмотри на вечернее небо хотя бы одну минуту.",
  "Выучи одно новое слово на иностранном языке.",
  "Сложи из бумаги что-нибудь маленькое и забавное.",
  "Узнай у родственника историю его любимой песни.",
  "Наведи уют в одном небольшом уголке комнаты.",
  "Найди предмет, который напоминает тебе о хорошем дне.",
  "Придумай смешное название сегодняшнему дню.",
  "Послушай звуки вокруг и насчитай пять разных.",
  "Сделай снимок интересной фактуры: дерева, стены или ткани.",
  "Напиши себе записку, которую будет приятно найти через месяц.",
  "Попробуй фрукт или овощ, который давно не выбирал.",
  "Проведи десять минут за делом, которое не обязано приносить пользу.",
  "Найди в книге или статье один неожиданный факт.",
  "Составь короткий плейлист из трёх песен под сегодняшнее настроение.",
  "Нарисуй предмет рядом с собой, не отрывая карандаш от бумаги.",
  "Поблагодари кого-нибудь за небольшую повседневную помощь.",
  "Посмотри на знакомую комнату так, будто видишь её впервые.",
  "Сделай бумажный самолётик и проверь, как далеко он пролетит в безопасном месте.",
  "Узнай значение своего имени или имени близкого человека.",
  "Найди красивую букву или вывеску по дороге и сфотографируй её.",
  "Придумай альтернативное название своему любимому блюду.",
  "Устрой пятиминутную паузу и просто посиди в тишине.",
  "Пересмотри старую фотографию и запиши одну деталь, которую забыл.",
  "Сделай маленький набросок того, что видишь из окна.",
  "Поменяй местами две небольшие вещи на столе — просто ради новизны.",
  "Найди дома вещь необычной формы.",
  "Напиши три вещи, которые сегодня были вполне неплохими.",
  "Узнай, какая птица чаще всего встречается в твоём районе.",
  "Придумай короткую историю про случайный предмет.",
  "Включи песню и попробуй угадать, какой инструмент звучит первым.",
  "Сделай кому-нибудь комплимент о поступке или умении.",
  "Найди старую семейную фотографию и расспроси о ней.",
  "Попробуй нарисовать кота за тридцать секунд.",
  "Собери маленькую коллекцию из трёх красивых камешков или листьев, не срывая живые растения.",
  "Посмотри короткое видео о месте, где никогда не бывал.",
  "Сделай заставку телефона из собственной фотографии.",
  "Придумай эмблему для сегодняшнего дня.",
  "Разбери одну маленькую коробку или ящик без спешки.",
  "Скажи близкому человеку, что рад его видеть.",
  "Найди дома самый старый предмет и предположи, сколько ему лет.",
  "Понаблюдай за дождём или ветром из безопасного места.",
  "Напиши пять слов, которые описывают сегодняшний день.",
  "Попробуй сделать привычное дело другой рукой.",
  "Сделай фото отражения — в зеркале, витрине или луже.",
  "Узнай, что интересного произошло в мире в день твоего рождения.",
  "Придумай новое применение пустой коробке или упаковке.",
  "Посиди рядом с домашним питомцем и удели ему спокойное внимание.",
  "Составь мини-рейтинг из трёх любимых запахов.",
  "Найди предмет своего любимого цвета и поставь его на видное место.",
  "Нарисуй карту комнаты по памяти.",
  "Почитай стихотворение вслух или про себя.",
  "Сделай доброе дело дома, не объявляя об этом.",
  "Выбери случайную страницу книги и прочитай один абзац.",
  "Придумай смешное прозвище для комнатного растения.",
  "Сфотографируй то, на что обычно не обращаешь внимания.",
  "Узнай, как звучит твоё имя на другом языке.",
  "Сделай паузу и потянись так, как приятно твоему телу.",
  "Найди в любимом фильме деталь, которую раньше не замечал.",
  "Напиши короткое пожелание самому себе на завтра.",
  "Устрой маленький пикник дома: разложи перекус на тарелке и смени место.",
  "Придумай вопрос, который хотел бы задать человеку из прошлого.",
  "Найди в интернете фотографию места, куда однажды хотел бы съездить.",
  "Сделай коллаж из трёх собственных фотографий."
];

const $ = (id) => document.getElementById(id);
const DB_NAME = "klopat-memory";
const STORE = "photos";
const state = { today: null, filter: "all", photoUrl: null, reminderTimer: null };
const defaultData = { lastDate: "", records: {}, favorites: [], settings: { theme: "light", accent: "sage", reminder: false, reminderTime: "09:00" } };
let data = loadData();

function loadData() {
  try { return { ...structuredClone(defaultData), ...JSON.parse(localStorage.getItem("klopat-data") || "{}") }; }
  catch { return structuredClone(defaultData); }
}
function saveData() { localStorage.setItem("klopat-data", JSON.stringify(data)); }
function localDateKey(date = new Date()) {
  return `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,"0")}-${String(date.getDate()).padStart(2,"0")}`;
}
function dateFromKey(key) { const [y,m,d] = key.split("-").map(Number); return new Date(y,m-1,d); }
function formatDate(key, opts={day:"numeric",month:"long",year:"numeric"}) {
  return new Intl.DateTimeFormat("ru-RU", opts).format(dateFromKey(key));
}
function hashDate(key) {
  let h=2166136261; for (const c of key) { h ^= c.charCodeAt(0); h = Math.imul(h,16777619); }
  return (h>>>0) % TASKS.length;
}
function makeRecord(key, taskIndex) {
  return { date:key, taskIndex, status:"skipped", favorite:false, note:"", photoId:null, replaced:false };
}
function ensureToday() {
  const today = localDateKey();
  if (data.lastDate && data.lastDate !== today) {
    let cursor = dateFromKey(data.lastDate); cursor.setDate(cursor.getDate()+1);
    const end = dateFromKey(today);
    while (cursor < end) {
      const key = localDateKey(cursor);
      if (!data.records[key]) data.records[key] = makeRecord(key, hashDate(key));
      cursor.setDate(cursor.getDate()+1);
    }
  }
  if (!data.records[today]) data.records[today] = makeRecord(today, hashDate(today));
  data.lastDate = today; state.today = data.records[today]; saveData();
}
function dbOpen() {
  return new Promise((resolve,reject) => {
    const req=indexedDB.open(DB_NAME,1);
    req.onupgradeneeded=()=>req.result.createObjectStore(STORE);
    req.onsuccess=()=>resolve(req.result); req.onerror=()=>reject(req.error);
  });
}
async function dbPut(id, blob) { const db=await dbOpen(); return new Promise((res,rej)=>{const tx=db.transaction(STORE,"readwrite");tx.objectStore(STORE).put(blob,id);tx.oncomplete=()=>res();tx.onerror=()=>rej(tx.error);}); }
async function dbGet(id) { const db=await dbOpen(); return new Promise((res,rej)=>{const r=db.transaction(STORE).objectStore(STORE).get(id);r.onsuccess=()=>res(r.result||null);r.onerror=()=>rej(r.error);}); }
async function dbDelete(id) { const db=await dbOpen(); return new Promise((res,rej)=>{const tx=db.transaction(STORE,"readwrite");tx.objectStore(STORE).delete(id);tx.oncomplete=()=>res();tx.onerror=()=>rej(tx.error);}); }
async function dbAll() { const db=await dbOpen(); return new Promise((res,rej)=>{const tx=db.transaction(STORE);const keys=tx.objectStore(STORE).getAllKeys();const vals=tx.objectStore(STORE).getAll();tx.oncomplete=()=>res(Object.fromEntries(keys.result.map((k,i)=>[k,vals.result[i]])));tx.onerror=()=>rej(tx.error);}); }
function toast(message) { const el=$("toast"); el.textContent=message;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),2200); }
function applySettings() {
  document.documentElement.dataset.theme=data.settings.theme;
  document.documentElement.dataset.accent=data.settings.accent;
  document.querySelectorAll(".theme-choice").forEach(b=>b.classList.toggle("selected",b.dataset.theme===data.settings.theme));
  document.querySelectorAll(".color-dot").forEach(b=>b.classList.toggle("selected",b.dataset.accent===data.settings.accent));
  $("reminderEnabled").checked=!!data.settings.reminder;
  $("reminderTime").value=data.settings.reminderTime||"09:00";
}
function renderToday() {
  const r=state.today;
  $("todayDate").textContent=formatDate(r.date,{weekday:"long",day:"numeric",month:"long"});
  $("taskNumber").textContent=`№ ${String(r.taskIndex+1).padStart(2,"0")}`;
  $("taskText").textContent=TASKS[r.taskIndex];
  $("taskMood").textContent="маленький повод заметить день";
  $("dailyCard").classList.toggle("is-complete",r.status==="done");
  $("completeBtn").innerHTML=r.status==="done"?'Уже сделано <span>✓</span>':'Я это сделал <span>↗</span>';
  $("completeBtn").disabled=r.status==="done";
  $("replaceBtn").disabled=r.replaced;
  $("replaceBtn").style.opacity=r.replaced?".45":"1";
  $("favoriteBtn").classList.toggle("is-favorite",data.favorites.includes(r.taskIndex));
  $("favoriteBtn").textContent=data.favorites.includes(r.taskIndex)?"♥":"♡";
  $("noteInput").value=r.note||"";
  renderPhoto();
}
async function renderPhoto() {
  const box=$("photoPreview");box.innerHTML="";
  if(!state.today.photoId){$("photoHint").textContent="Из камеры или галереи";return;}
  const blob=await dbGet(state.today.photoId);
  if(!blob)return;
  if(state.photoUrl)URL.revokeObjectURL(state.photoUrl);
  state.photoUrl=URL.createObjectURL(blob);
  const img=document.createElement("img");img.src=state.photoUrl;img.alt="Фото-воспоминание";
  const remove=document.createElement("button");remove.className="remove-photo";remove.textContent="Удалить фото";
  remove.onclick=async()=>{await dbDelete(state.today.photoId);state.today.photoId=null;saveData();renderPhoto();toast("Фото удалено");};
  box.append(img,remove);$("photoHint").textContent="Фото сохранено на устройстве";
}
function switchScreen(id) {
  document.querySelectorAll(".screen").forEach(s=>s.classList.toggle("active",s.id===id));
  document.querySelectorAll(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.screen===id));
  if(id==="historyScreen")renderHistory();
}
async function renderHistory() {
  const list=$("historyList");list.innerHTML="";
  let records=Object.values(data.records).sort((a,b)=>b.date.localeCompare(a.date));
  if(state.filter==="favorites") records=records.filter(r=>data.favorites.includes(r.taskIndex));
  if(!records.length){list.innerHTML='<div class="empty-state"><div class="empty-icon">✳</div><strong>Пока здесь тихо</strong><p>Понравившиеся задания и прожитые дни появятся здесь. Никакой спешки.</p></div>';return;}
  for(const r of records){
    const card=document.createElement("article");card.className="history-card";
    const meta=document.createElement("div");meta.className="history-meta";
    const date=document.createElement("span");date.textContent=formatDate(r.date,{day:"numeric",month:"long",year:"numeric"});
    const status=document.createElement("span");status.className="status "+(r.status==="done"?"done":"");status.textContent=r.status==="done"?"СДЕЛАНО":"БЕЗ ОТМЕТКИ";
    meta.append(date,status);
    const title=document.createElement("h3");title.textContent=TASKS[r.taskIndex];
    card.append(meta,title);
    if(r.note){const p=document.createElement("p");p.textContent=r.note;card.append(p);}
    if(r.photoId){const blob=await dbGet(r.photoId);if(blob){const img=document.createElement("img");img.src=URL.createObjectURL(blob);img.alt="Фото из этого дня";card.append(img);}}
    if(data.favorites.includes(r.taskIndex)){const fav=document.createElement("p");fav.textContent="♥ В избранном";card.append(fav);}
    list.append(card);
  }
}
function setFilter(filter) {
  state.filter=filter;document.querySelectorAll(".segment").forEach(b=>b.classList.toggle("active",b.dataset.filter===filter));renderHistory();
}
function completeToday() {
  if(state.today.status==="done")return;
  state.today.status="done";saveData();renderToday();
  if(navigator.vibrate)navigator.vibrate([18,35,18]);
  $("dailyCard").animate([{transform:"scale(1)"},{transform:"scale(1.015)"},{transform:"scale(1)"}],{duration:380,easing:"ease-out"});
  toast("Этот момент теперь с тобой ✳");
}
function replaceTask() {
  if(state.today.replaced){toast("Сегодня замена уже использована");return;}
  const old=state.today.taskIndex;
  let next=old;while(next===old)next=Math.floor(Math.random()*TASKS.length);
  state.today.taskIndex=next;state.today.replaced=true;state.today.status="skipped";state.today.note="";state.today.photoId=null;
  saveData();renderToday();toast("Пусть будет другая идея");
}
async function compressImage(file) {
  const imageBitmap=await createImageBitmap(file);
  const max=1400,scale=Math.min(1,max/Math.max(imageBitmap.width,imageBitmap.height));
  const canvas=document.createElement("canvas");canvas.width=Math.round(imageBitmap.width*scale);canvas.height=Math.round(imageBitmap.height*scale);
  canvas.getContext("2d").drawImage(imageBitmap,0,0,canvas.width,canvas.height);
  return await new Promise(resolve=>canvas.toBlob(resolve,"image/jpeg",.78));
}
async function handlePhoto(file) {
  if(!file||!file.type.startsWith("image/"))return;
  try{
    const blob=await compressImage(file);
    if(state.today.photoId)await dbDelete(state.today.photoId);
    const id=`${state.today.date}-${Date.now()}`;
    await dbPut(id,blob);state.today.photoId=id;saveData();renderPhoto();toast("Фото сохранено");
  }catch(e){toast("Не получилось обработать фото");console.error(e);}
}
function scheduleReminder() {
  if(state.reminderTimer)clearTimeout(state.reminderTimer);
  if(!data.settings.reminder||Notification.permission!=="granted")return;
  const [h,m]=(data.settings.reminderTime||"09:00").split(":").map(Number);
  const now=new Date(),target=new Date();target.setHours(h,m,0,0);if(target<=now)target.setDate(target.getDate()+1);
  state.reminderTimer=setTimeout(()=>{
    if(localDateKey()===data.lastDate && "serviceWorker" in navigator){
      navigator.serviceWorker.ready.then(reg=>reg.showNotification("Твой новый клопат ✳",{body:"Открой приложение — сегодня тебя ждёт маленькая идея.",icon:"./icon.svg",badge:"./icon.svg"}));
    }
    scheduleReminder();
  },target-now);
}
async function enableReminder() {
  if(!("Notification" in window)){toast("Уведомления не поддерживаются");$("reminderEnabled").checked=false;return;}
  const permission=await Notification.requestPermission();
  if(permission!=="granted"){data.settings.reminder=false;$("reminderEnabled").checked=false;saveData();toast("Разрешение на уведомления не выдано");return;}
  data.settings.reminder=true;saveData();scheduleReminder();toast("Напоминание включено, пока приложение открыто");
}
async function testNotification() {
  if(!("Notification" in window)){toast("Уведомления не поддерживаются");return;}
  const permission=await Notification.requestPermission();
  if(permission==="granted")new Notification("Привет от Клопата ✳",{body:"Это просто маленькое напоминание о хорошем."});
  else toast("Разреши уведомления в настройках браузера");
}
async function exportBackup() {
  try{
    const photos=await dbAll(),encoded={};
    for(const [id,blob] of Object.entries(photos))encoded[id]=await blobToDataURL(blob);
    const payload={app:"klopat",version:1,exportedAt:new Date().toISOString(),data,photos:encoded};
    const blob=new Blob([JSON.stringify(payload)],{type:"application/json"});
    const url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download=`klopat-backup-${localDateKey()}.json`;a.click();URL.revokeObjectURL(url);toast("Резервная копия готова");
  }catch(e){toast("Не удалось создать копию");console.error(e);}
}
function blobToDataURL(blob){return new Promise((resolve,reject)=>{const r=new FileReader();r.onload=()=>resolve(r.result);r.onerror=reject;r.readAsDataURL(blob);});}
function dataURLToBlob(url){const [head,body]=url.split(",");const mime=(head.match(/:(.*?);/)||[])[1]||"image/jpeg";const bin=atob(body);const bytes=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)bytes[i]=bin.charCodeAt(i);return new Blob([bytes],{type:mime});}
async function importBackup(file) {
  try{
    const payload=JSON.parse(await file.text());
    if(payload.app!=="klopat"||!payload.data?.records)throw new Error("Неверный формат");
    if(!confirm("Импорт заменит текущую историю и настройки. Продолжить?"))return;
    const db=await dbOpen();await new Promise((res,rej)=>{const tx=db.transaction(STORE,"readwrite");tx.objectStore(STORE).clear();tx.oncomplete=res;tx.onerror=()=>rej(tx.error);});
    for(const [id,url] of Object.entries(payload.photos||{}))await dbPut(id,dataURLToBlob(url));
    data=payload.data;ensureToday();applySettings();renderToday();renderHistory();toast("Копия восстановлена");
  }catch(e){toast("Не удалось импортировать файл");console.error(e);}
}
$("completeBtn").addEventListener("click",completeToday);
$("replaceBtn").addEventListener("click",replaceTask);
$("favoriteBtn").addEventListener("click",()=>{const i=state.today.taskIndex;data.favorites=data.favorites.includes(i)?data.favorites.filter(x=>x!==i):[...data.favorites,i];saveData();renderToday();toast(data.favorites.includes(i)?"Добавлено в избранное":"Убрано из избранного");});
$("noteInput").addEventListener("input",e=>{state.today.note=e.target.value;saveData();});
$("photoInput").addEventListener("change",e=>handlePhoto(e.target.files[0]));
document.querySelectorAll(".nav-item").forEach(b=>b.addEventListener("click",()=>switchScreen(b.dataset.screen)));
document.querySelectorAll(".segment").forEach(b=>b.addEventListener("click",()=>setFilter(b.dataset.filter)));
document.querySelectorAll(".theme-choice").forEach(b=>b.addEventListener("click",()=>{data.settings.theme=b.dataset.theme;saveData();applySettings();}));
document.querySelectorAll(".color-dot").forEach(b=>b.addEventListener("click",()=>{data.settings.accent=b.dataset.accent;saveData();applySettings();}));
$("themeQuick").addEventListener("click",()=>{data.settings.theme=data.settings.theme==="light"?"dark":"light";saveData();applySettings();});
$("reminderEnabled").addEventListener("change",e=>{if(e.target.checked)enableReminder();else{data.settings.reminder=false;saveData();scheduleReminder();}});
$("reminderTime").addEventListener("change",e=>{data.settings.reminderTime=e.target.value;saveData();scheduleReminder();});
$("testNotification").addEventListener("click",testNotification);
$("exportBtn").addEventListener("click",exportBackup);
$("importInput").addEventListener("change",e=>importBackup(e.target.files[0]));
window.addEventListener("focus",()=>{if(localDateKey()!==data.lastDate){ensureToday();renderToday();}});
document.addEventListener("visibilitychange",()=>{if(!document.hidden&&localDateKey()!==data.lastDate){ensureToday();renderToday();}});
ensureToday();applySettings();renderToday();scheduleReminder();
if("serviceWorker" in navigator && location.protocol!=="file:")navigator.serviceWorker.register("./sw.js").catch(console.warn);
