const IS_WEB = /^https?:$/.test(location.protocol);
const INVITE = {
 invitationId: '883e949b-93af-4199-9545-da0e8a033e14',
 shareUrl: IS_WEB ? location.href.split('#')[0].split('?')[0].replace(/index\.html$/, '') : 'https://moatazshabara.github.io/wedding2/',
 weddingDate: '2027-01-14T19:00:00+02:00',
 calStart: '20270114T170000Z',
 calEnd: '20270114T200000Z',
 locationUrl: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('نادي القوات المسلحة رأس البر دمياط'),
 year: 2027, month: 0, day: 14
};
const COPY = {
 copied:'تم نسخ رابط الدعوة!',
 shareText:'يسعدنا دعوتكم لحفل زفاف معتز وإسراء، الخميس ١٤ يناير ٢٠٢٧، الساعة ٧ مساءً، نادي القوات المسلحة، رأس البر. بحضوركم تتم فرحتنا ♥'
};
const $ = sel => document.querySelector(sel);
const $$ = sel => document.querySelectorAll(sel);
let currentLang = 'ar';
let heartInterval = null;
let opened = false;
let resumeTimer = null;
let autoScrollFrame = null;
let scrollPosition = 0;
let scrollLastTime = null;
let isTouching = false;
let userPausedUntil = 0;
const t = () => currentLang === 'en' ? ENGLISH_COPY : COPY;

// Arabic text -> English text. Keys must match the Arabic text in index.html exactly.
const ENGLISH_TEXT = {
 "دعوة زفاف": "Wedding Invitation",
 "معتز": "Moataz",
 "إسراء": "Esraa",
 "١٤ يناير ٢٠٢٧": "14 January 2027",
 "نتشرف بدعوتكم لحفل زفافنا": "We would be delighted to have you at our wedding",
 "افتح الدعوة": "Open Invitation",
 "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ": "In the name of Allah, the Most Compassionate, the Most Merciful",
 "﴿وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً﴾": "“And among His signs is that He created for you spouses from among yourselves, so that you may find tranquility in them, and He placed affection and mercy between you.”",
 "من سورة الروم، الآية ٢١": "Meaning of Surah Ar-Rum, verse 21",
 "احفظوا هذا اليوم": "Save the Date",
 "والد العريس": "Groom’s Father",
 "والد العروسة": "Bride’s Father",
 "الأستاذ": "Mr.",
 "عوض شبارة": "Awad Shabara",
 "محمد الخضري": "Mohamed Elkhodary",
 "بكل الحب والفرح ندعوكم": "With love and joy, we invite you",
 "لمشاركتنا حفل زفافنا": "to celebrate our wedding",
 "حفل الزفاف": "Wedding Celebration",
 "نسعد بحضوركم ومشاركتكم فرحتنا": "Your presence will make our joy complete",
 "الخميس": "Thursday",
 "٧ مساءً": "7 PM",
 "١٤": "14",
 "يناير": "January",
 "٢٠٢٧": "2027",
 "العد التنازلي لحفل الزفاف": "Counting Down to Our Wedding",
 "خربشوا المربعات… واكتشفوا فاضل قد إيه على أجمل ليلة لينا ♥": "Scratch the squares… see how soon our beautiful night begins ♥",
 "يوم": "Days",
 "ساعة": "Hours",
 "دقيقة": "Minutes",
 "ثانية": "Seconds",
 "يناير ٢٠٢٧": "January 2027",
 "أضف إلى التقويم": "Add to Calendar",
 "تقويم آبل": "Apple Calendar",
 "مكان حفل الزفاف": "Wedding Venue",
 "نادي القوات المسلحة — قاعة Marry me": "Armed Forces Club — “Marry Me” Hall",
 "رأس البر، دمياط": "Ras El Bar, Damietta",
 "الخميس ١٤ يناير ٢٠٢٧ · الساعة ٧ مساءً": "Thursday, 14 January 2027 · 7 PM",
 "افتح اللوكيشن": "Open Location",
 "وياك يحلو العمر": "Life Is Sweeter with You",
 "في كل صورة حكاية حب، وأجمل حكاياتنا لسه هتبدأ بوجودكم معانا.": "Every photo tells a love story. With you beside us, our most beautiful chapter is about to begin.",
 "شاركوا فرحتنا": "Share Our Joy",
 "مشاركة الدعوة": "Share the Invitation",
 "شاركوها مع الأهل والأصحاب": "Share with family and friends",
 "نسخ الرابط": "Copy Link",
 "زوز يهنئ العروسين — لتصميم دعوتك تواصل معنا": "ZuUz wishes the couple a lifetime of happiness — Contact us for your invitation",
 "معتز وإسراء": "Moataz & Esraa",
 "صور معتز وإسراء": "Photos of Moataz & Esraa",
 "الصورة السابقة": "Previous photo",
 "الصورة التالية": "Next photo",
 "موقع حفل الزفاف — نادي القوات المسلحة": "Wedding venue — Armed Forces Club",
 "من حكاية معتز وإسراء — 1": "Moataz & Esraa’s story — 1",
 "من حكاية معتز وإسراء — 2": "Moataz & Esraa’s story — 2",
 "من حكاية معتز وإسراء — 3": "Moataz & Esraa’s story — 3",
 "من حكاية معتز وإسراء — 4": "Moataz & Esraa’s story — 4"
};
const ENGLISH_COPY = {
 copied:'Invitation link copied!',shareText:'Join us for the wedding of Moataz & Esraa on Thursday, 14 January 2027, at 7 PM, Armed Forces Club, Ras El Bar. Your presence will make our joy complete ♥',
 scratchHere:'Scratch here',revealed:'Number revealed',scratchLabels:['Reveal days by scratching or pressing Enter','Reveal hours by scratching or pressing Enter','Reveal minutes by scratching or pressing Enter','Reveal seconds by scratching or pressing Enter'],
 playMusic:'Play music',pauseMusic:'Pause music',playSlides:'Play slideshow',pauseSlides:'Pause slideshow',photo:'Photo',
 calendarTitle:'Moataz & Esraa’s Wedding',calendarDetails:'Thursday, 14 January 2027, at 7 PM, Cairo time.',
 calendarLocation:'Armed Forces Club, “Marry Me” Hall, Ras El Bar, Damietta'
};
Object.assign(COPY,{
 scratchHere:'اخربش هنا',revealed:'تم كشف الرقم',scratchLabels:['اكشف عدد يوم بالخربشة أو الضغط على Enter','اكشف عدد ساعة بالخربشة أو الضغط على Enter','اكشف عدد دقيقة بالخربشة أو الضغط على Enter','اكشف عدد ثانية بالخربشة أو الضغط على Enter'],
 playMusic:'تشغيل الموسيقى',pauseMusic:'إيقاف الموسيقى',playSlides:'تشغيل الصور',pauseSlides:'إيقاف الصور',photo:'صورة',
 calendarTitle:'حفل زفاف معتز وإسراء',calendarDetails:'الخميس ١٤ يناير ٢٠٢٧، الساعة ٧ مساءً بتوقيت القاهرة.',
 calendarLocation:'نادي القوات المسلحة، قاعة Marry me، رأس البر، دمياط'
});
const languageTextNodes=[],languageAttributes=[];
function captureLanguageContent(){
 const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
 while(walker.nextNode()){
  const node=walker.currentNode,arabic=node.nodeValue.trim();
  if(Object.prototype.hasOwnProperty.call(ENGLISH_TEXT,arabic))languageTextNodes.push({node,original:node.nodeValue,arabic});
 }
 document.querySelectorAll('[placeholder],[aria-label],[alt],[title]').forEach(element=>{
  ['placeholder','aria-label','alt','title'].forEach(attribute=>{
   const arabic=element.getAttribute(attribute);
   if(arabic&&Object.prototype.hasOwnProperty.call(ENGLISH_TEXT,arabic))languageAttributes.push({element,attribute,arabic});
  });
 });
}
function applyLanguage(language){
 currentLang=language==='en'?'en':'ar';
 document.documentElement.lang=currentLang;document.documentElement.dir=currentLang==='ar'?'rtl':'ltr';
 languageTextNodes.forEach(({node,original,arabic})=>{node.nodeValue=currentLang==='ar'?original:original.replace(arabic,ENGLISH_TEXT[arabic]);});
 languageAttributes.forEach(({element,attribute,arabic})=>element.setAttribute(attribute,currentLang==='ar'?arabic:ENGLISH_TEXT[arabic]));
 const button=$('#languageBtn');button.textContent=currentLang==='ar'?'EN':'ع';button.lang=currentLang==='ar'?'en':'ar';
 button.setAttribute('aria-label',currentLang==='ar'?'Switch to English':'التغيير إلى العربية');
 document.title=currentLang==='ar'?'دعوة زفاف معتز وإسراء':'Moataz & Esraa — Wedding Invitation';
 buildCalendar();updateCountdown();updateShareLinks();setupCalendar();syncMusicButton();
 $('#slidePlay').setAttribute('aria-label',slidePaused?t().playSlides:t().pauseSlides);
 [...$('#slideDots').children].forEach((el,i)=>el.setAttribute('aria-label',`${t().photo} ${i+1}`));
 $$('.scratch-cover').forEach((el,i)=>el.setAttribute('aria-label',el.classList.contains('revealed')?t().revealed:t().scratchLabels[i]));
 if($('#shareStatus').textContent)$('#shareStatus').textContent=t().copied;
 document.dispatchEvent(new Event('invitationlanguagechange'));
 pauseAutoScroll();
}

function stopAutoScroll(){
  if (autoScrollFrame !== null) cancelAnimationFrame(autoScrollFrame);
  autoScrollFrame = null;
  scrollLastTime = null;
}
function formHasFocus(){return document.activeElement && /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName);}
function startAutoScroll(){
  stopAutoScroll();
  if (!opened || formHasFocus() || isTouching || document.hidden || performance.now() < userPausedUntil || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.documentElement.style.scrollBehavior = 'auto';
  scrollPosition = window.scrollY;
  function step(ts){
    if (formHasFocus() || isTouching || document.hidden) { stopAutoScroll(); return; }
    if (scrollLastTime === null) scrollLastTime = ts;
    const dt = Math.min((ts - scrollLastTime) / 1000, .05);
    scrollLastTime = ts;
    const max = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    if (scrollPosition >= max - 1) {stopAutoScroll(); return;}
    scrollPosition = Math.min(scrollPosition + 28 * dt, max);
    window.scrollTo(0,scrollPosition);
    autoScrollFrame = requestAnimationFrame(step);
  }
  autoScrollFrame = requestAnimationFrame(step);
}
function pauseAutoScroll(){
  if (!opened) return;
  stopAutoScroll();
  clearTimeout(resumeTimer);
  userPausedUntil = performance.now()+5000;
  resumeTimer = setTimeout(startAutoScroll,5010);
}
function buildCalendar(){
  const grid=$('#calendarGrid');grid.replaceChildren();
  const days=currentLang==='ar'?['ن','ث','ر','خ','ج','س','ح']:['Mo','Tu','We','Th','Fr','Sa','Su'];
  days.forEach(v=>{const d=document.createElement('div');d.className='weekday';d.textContent=v;grid.append(d);});
  const first=new Date(Date.UTC(INVITE.year,INVITE.month,1));
  const blanks=(first.getUTCDay()+6)%7;
  const total=new Date(Date.UTC(INVITE.year,INVITE.month+1,0)).getUTCDate();
  for(let i=0;i<blanks;i++)grid.append(document.createElement('div'));
  for(let n=1;n<=total;n++){
    const d=document.createElement('div');d.textContent=n.toLocaleString(currentLang==='ar'?'ar-EG':'en-US');
    if(n===INVITE.day)d.className='selected';grid.append(d);
  }
}
function updateCountdown(){
  const diff=Math.max(0,new Date(INVITE.weddingDate).getTime()-Date.now());
  const values=[Math.floor(diff/86400000),Math.floor(diff/3600000)%24,Math.floor(diff/60000)%60,Math.floor(diff/1000)%60];
  ['days','hours','minutes','seconds'].forEach((unit,i)=>{
    document.getElementById('count-'+unit).textContent=values[i].toLocaleString(currentLang==='ar'?'ar-EG':'en-US',{minimumIntegerDigits:2});
  });
}
function openInvitation(trigger){
  if(opened)return;
  opened=true;tryStartMusic();
  const r=trigger.getBoundingClientRect();burstHearts(r.left+r.width/2,r.top+r.height/2,10);
  clearTimeout(resumeTimer);
  document.body.classList.remove('intro-active');$('#introScreen').classList.add('hidden');$('#app').classList.remove('hidden');
  document.documentElement.style.scrollBehavior='auto';window.scrollTo(0,0);revealOnScroll();setupScratchCards();
  userPausedUntil=0;startAutoScroll();
}
function toggleMusic(){const a=$('#bgMusic');if(a.paused)a.play().then(syncMusicButton).catch(syncMusicButton);else {a.pause();syncMusicButton();}}
function icsDataUri(){
  const esc=s=>String(s).replace(/[\\;,]/g,'\\$&').replace(/\n/g,'\\n');
  const stamp=new Date().toISOString().replace(/[-:]|\.\d{3}/g,'');
  const lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Wedding Invitation//EN','BEGIN:VEVENT',
    'UID:'+INVITE.invitationId+'@wedding','DTSTAMP:'+stamp,'DTSTART:'+INVITE.calStart,'DTEND:'+INVITE.calEnd,
    'SUMMARY:'+esc(t().calendarTitle),'DESCRIPTION:'+esc(t().calendarDetails+'\n'+INVITE.locationUrl+'\n'+INVITE.shareUrl),
    'LOCATION:'+esc(t().calendarLocation),'END:VEVENT','END:VCALENDAR'];
  return 'data:text/calendar;charset=utf-8,'+encodeURIComponent(lines.join('\r\n'));
}
function setupCalendar(){
  const google='https://www.google.com/calendar/render?'+new URLSearchParams({
    action:'TEMPLATE',text:t().calendarTitle,dates:INVITE.calStart+'/'+INVITE.calEnd,
    details:t().calendarDetails+'\n'+INVITE.locationUrl+'\n'+INVITE.shareUrl,
    location:t().calendarLocation,ctz:'Africa/Cairo'
  });
  const apple=/iPad|iPhone|iPod|Macintosh/.test(navigator.userAgent);
  const ics=icsDataUri();
  const main=$('#calendarBtn'),appleBtn=$('.apple-calendar');
  appleBtn.href=ics;appleBtn.setAttribute('download','wedding.ics');
  if(apple){main.href=ics;main.setAttribute('download','wedding.ics');main.removeAttribute('target');}
  else{main.href=google;main.removeAttribute('download');main.target='_blank';main.rel='noopener noreferrer';}
}
function updateShareLinks(){
  const u=INVITE.shareUrl;
  $('#whatsappShare').href='https://wa.me/?text='+encodeURIComponent(t().shareText+'\n'+u);
  $('#facebookShare').href='https://www.facebook.com/sharer/sharer.php?u='+encodeURIComponent(u);
  $('#telegramShare').href='https://t.me/share/url?url='+encodeURIComponent(u)+'&text='+encodeURIComponent(t().shareText);
  $('#locationBtn').href=INVITE.locationUrl;$('#viewMapsBtn').href=INVITE.locationUrl;
}
async function copyInvite(){
  try{await navigator.clipboard.writeText(INVITE.shareUrl);}
  catch(_){const a=document.createElement('textarea');a.value=INVITE.shareUrl;a.style.position='fixed';a.style.opacity='0';document.body.append(a);a.select();a.setSelectionRange(0,a.value.length);const ok=document.execCommand('copy');a.remove();if(!ok)return;}
  $('#shareStatus').textContent=t().copied;setTimeout(()=>$('#shareStatus').textContent='',2600);
}

let slideIndex=0,slidePaused=false,slideTimer=null,slideInView=false;
function showSlide(n){
  const slides=[...$$('.memory-slide')];slideIndex=(n+slides.length)%slides.length;
  slides.forEach((el,i)=>{
    el.className='memory-slide'+(i===slideIndex?' is-current':i===(slideIndex+slides.length-1)%slides.length?' is-prev':i===(slideIndex+1)%slides.length?' is-next':'');
    el.setAttribute('aria-hidden',String(i!==slideIndex));
  });
  [...$('#slideDots').children].forEach((el,i)=>{el.classList.toggle('active',i===slideIndex);el.setAttribute('aria-pressed',String(i===slideIndex));});
}
function scheduleSlides(){clearInterval(slideTimer);if(!slidePaused && slideInView && !document.hidden)slideTimer=setInterval(()=>showSlide(slideIndex+1),4200);}
function setupGallery(){
  $$('.memory-slide').forEach((_,i)=>{const b=document.createElement('button');b.type='button';b.setAttribute('aria-label',`${t().photo} ${i+1}`);b.onclick=()=>{showSlide(i);scheduleSlides();};$('#slideDots').append(b);});
  $('#slidePrev').onclick=()=>{showSlide(slideIndex-1);scheduleSlides();};
  $('#slideNext').onclick=()=>{showSlide(slideIndex+1);scheduleSlides();};
  $('#slidePlay').onclick=()=>{slidePaused=!slidePaused;$('#slidePlay').textContent=slidePaused?'▶︎':'Ⅱ';$('#slidePlay').setAttribute('aria-pressed',String(slidePaused));$('#slidePlay').setAttribute('aria-label',slidePaused?t().playSlides:t().pauseSlides);scheduleSlides();};
  let touchX=null;
  $('#photoSlider').addEventListener('touchstart',e=>touchX=e.touches[0].clientX,{passive:true});
  $('#photoSlider').addEventListener('touchend',e=>{if(touchX!==null){const dx=e.changedTouches[0].clientX-touchX;if(Math.abs(dx)>35){showSlide(slideIndex+(dx<0?1:-1));scheduleSlides();}}touchX=null;},{passive:true});
  $('#photoSlider').addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();showSlide(slideIndex+(e.key==='ArrowLeft'?-1:1));scheduleSlides();}});
  new IntersectionObserver(entries=>{slideInView=entries[0].isIntersecting;scheduleSlides();},{threshold:.25}).observe($('#photoSlider'));
  showSlide(0);
}

function initializeInvitation(){
  captureLanguageContent();
  $('#languageBtn').onclick=()=>applyLanguage(currentLang==='ar'?'en':'ar');
  const audio=$('#bgMusic');['play','pause','ended'].forEach(evt=>audio.addEventListener(evt,syncMusicButton));
  $('#openBtn').onclick=e=>openInvitation(e.currentTarget);
  $('#musicBtn').onclick=toggleMusic;
  $('#copyShare').onclick=copyInvite;
  ['wheel','keydown'].forEach(evt=>window.addEventListener(evt,pauseAutoScroll,{passive:true}));
  window.addEventListener('pointerdown',()=>{isTouching=true;pauseAutoScroll();},{passive:true});
  window.addEventListener('pointercancel',()=>{isTouching=false;pauseAutoScroll();},{passive:true});
  window.addEventListener('touchstart',()=>{isTouching=true;pauseAutoScroll();},{passive:true});
  ['touchend','touchcancel'].forEach(evt=>window.addEventListener(evt,()=>{isTouching=false;pauseAutoScroll();},{passive:true}));
  window.addEventListener('pointerup',()=>{isTouching=false;pauseAutoScroll();},{passive:true});
  document.addEventListener('focusin',()=>{if(formHasFocus())pauseAutoScroll();});
  document.addEventListener('focusout',e=>{if(/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName))pauseAutoScroll();});
  window.addEventListener('scroll',revealOnScroll,{passive:true});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stopAutoScroll();else pauseAutoScroll();scheduleSlides();});
  function firstGesture(e){if(e.target.closest('#musicBtn'))return;tryStartMusic();['pointerdown','touchstart','keydown'].forEach(evt=>document.removeEventListener(evt,firstGesture,true));}
  ['pointerdown','touchstart','keydown'].forEach(evt=>document.addEventListener(evt,firstGesture,{capture:true,passive:true}));
  setupGallery();
  applyLanguage('ar');
  setupScratchCards();
  setInterval(updateCountdown,1000);startHearts();revealOnScroll();tryStartMusic();
}

function createFallingHeart(){
  if (document.hidden) return;
  const heart = document.createElement("div");
  heart.className = "fall-heart";
  heart.textContent = Math.random() > 0.5 ? "♥︎" : "❤︎";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = (8 + Math.random() * 8) + "px";
  const duration = 10 + Math.random() * 6;
  heart.style.animationDuration = duration + "s";
  heart.setAttribute("aria-hidden", "true");
  heart.style.color = document.body.classList.contains("intro-active")
    ? (Math.random() > 0.5 ? "rgba(255,255,255,.35)" : "rgba(221,185,158,.28)")
    : "rgba(78,19,24,.23)";
  $("#heartsLayer").appendChild(heart);
  setTimeout(() => heart.remove(), duration * 1000 + 100);
}
function startHearts(){
  if (!heartInterval) {
    for (let i = 0; i < 4; i++) createFallingHeart();
    heartInterval = setInterval(createFallingHeart, 700);
  }
}
function burstHearts(x, y, count = 16, small = false){
  for (let i = 0; i < count; i++) {
    const heart = document.createElement("div");
    heart.className = "burst-heart";
    heart.textContent = Math.random() > 0.5 ? "♥︎" : "❤︎";
    heart.style.left = x + "px";
    heart.style.top = y + "px";
    heart.setAttribute("aria-hidden", "true");
    heart.style.fontSize = ((small ? 8 : 13) + Math.random() * (small ? 8 : 12)) + "px";
    if (small) heart.style.color = ['#f8e5bd', '#d0a65c', '#ec9da7'][i % 3];
    const angle = Math.random() * Math.PI * 2;
    const distance = 30 + Math.random() * 72;
    heart.style.setProperty("--x", Math.cos(angle) * distance + "px");
    heart.style.setProperty("--y", Math.sin(angle) * distance + "px");
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 1200);
  }
}
function revealOnScroll(){
  const trigger = window.innerHeight * 0.88;
  $$(".reveal:not(.visible)").forEach(el => {
    if (el.getBoundingClientRect().top < trigger) el.classList.add("visible");
  });
}
function syncMusicButton(){
  const audio = $("#bgMusic");
  const btn = $("#musicBtn");
  btn.classList.toggle("paused", audio.paused);
  btn.setAttribute("aria-label", audio.paused ? t().playMusic : t().pauseMusic);
}
function tryStartMusic(){
  const audio = $("#bgMusic");
  if (!audio || !audio.paused) return;
  audio.volume = 1;
  const promise = audio.play();
  if (promise && typeof promise.then === "function") {
    promise.then(syncMusicButton).catch(syncMusicButton);
  }
}

// A separate canvas sits above each number so countdown updates never reset the scratch.
function setupScratchCards(){
  $$('.scratch-cover').forEach(canvas=>{
    if(canvas.dataset.ready)return;
    const area=canvas.parentElement;
    if(!area.clientWidth)return;
    canvas.dataset.ready='true';
    const ctx=canvas.getContext('2d',{willReadFrequently:true});
    if(!ctx){canvas.remove();return;}
    let width=0,height=0,active=false,last=null,checks=0,revealed=false;
    function reveal(){
      if(revealed)return;
      const bounds=area.getBoundingClientRect();
      burstHearts(bounds.left+bounds.width/2,bounds.top+bounds.height/2,24,true);
      revealed=true;canvas.classList.add('revealed');canvas.tabIndex=-1;
      canvas.setAttribute('aria-hidden','true');canvas.setAttribute('aria-label',t().revealed);
    }
    function resize(){
      if(revealed)return;
      const w=area.clientWidth,h=area.clientHeight;
      if(!w||!h||(width===w&&height===h))return;
      const old=document.createElement('canvas');old.width=canvas.width;old.height=canvas.height;
      if(width)old.getContext('2d').drawImage(canvas,0,0);
      const existed=width>0; width=w;height=h;
      const ratio=Math.min(window.devicePixelRatio||1,2);
      canvas.width=Math.round(w*ratio);canvas.height=Math.round(h*ratio);ctx.setTransform(ratio,0,0,ratio,0,0);
      ctx.globalCompositeOperation='source-over';
      if(existed){ctx.drawImage(old,0,0,old.width,old.height,0,0,w,h);return;}
      paintCover(w,h);
    }
    function paintCover(w,h){
      const fill=ctx.createLinearGradient(0,0,w,h);fill.addColorStop(0,'#e9d6b2');fill.addColorStop(.48,'#c2a578');fill.addColorStop(1,'#f1e2c4');
      ctx.fillStyle=fill;ctx.fillRect(0,0,w,h);
      ctx.fillStyle='rgba(255,255,255,.23)';for(let y=2;y<h;y+=6)ctx.fillRect(0,y,w,1);
      ctx.fillStyle='#5a2025';ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='19px Georgia';ctx.fillText('♥',w/2,h*.35);
      ctx.font='10px Cairo, sans-serif';ctx.fillText(t().scratchHere,w/2,h*.7);
    }
    document.addEventListener('invitationlanguagechange',()=>{
      if(revealed||!width)return;
      const mask=document.createElement('canvas');mask.width=canvas.width;mask.height=canvas.height;mask.getContext('2d').drawImage(canvas,0,0);
      ctx.globalCompositeOperation='source-over';ctx.clearRect(0,0,width,height);paintCover(width,height);
      ctx.globalCompositeOperation='destination-in';ctx.drawImage(mask,0,0,mask.width,mask.height,0,0,width,height);ctx.globalCompositeOperation='source-over';
    });
    function erase(point){
      ctx.globalCompositeOperation='destination-out';ctx.lineCap='round';ctx.lineJoin='round';ctx.lineWidth=30;
      if(last){ctx.beginPath();ctx.moveTo(last.x,last.y);ctx.lineTo(point.x,point.y);ctx.stroke();}
      ctx.beginPath();ctx.arc(point.x,point.y,15,0,2*Math.PI);ctx.fill();last=point;
      if(++checks%5===0)check();
    }
    function check(){
      const pixels=ctx.getImageData(0,0,canvas.width,canvas.height).data;let clear=0,total=0;
      for(let p=3;p<pixels.length;p+=64){total++;if(pixels[p]<80)clear++;}
      if(clear/total>.4)reveal();
    }
    function point(e){const r=canvas.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top};}
    canvas.addEventListener('pointerdown',e=>{if(revealed)return;e.preventDefault();active=true;last=null;canvas.setPointerCapture(e.pointerId);erase(point(e));});
    canvas.addEventListener('pointermove',e=>{if(active&&!revealed){e.preventDefault();erase(point(e));}});
    ['pointerup','pointercancel','lostpointercapture'].forEach(type=>canvas.addEventListener(type,()=>{active=false;last=null;if(!revealed)check();}));
    canvas.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();reveal();}});
    resize();new ResizeObserver(resize).observe(area);
  });
}

initializeInvitation();
