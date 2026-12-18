import '@fontsource/ibm-plex-sans-arabic/400.css';
import '@fontsource/ibm-plex-sans-arabic/600.css';
import '@fontsource/ibm-plex-sans-arabic/700.css';
import '@fontsource/barlow-condensed/900.css';
import './styles.css';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { createIcons, Sun, Moon, Globe2, Footprints, Shirt, Goal, ShoppingBag, ArrowUpLeft, Share2, Clock3, ArrowDownRight, ShieldCheck, Sparkles, BadgePercent, MapPin, Navigation, ExternalLink, ArrowUp, LayoutGrid, Images, MessageCircle, X, ChevronRight, ChevronLeft, CheckCircle2, Maximize2 } from 'lucide';

const icons = { Sun, Moon, Globe2, Footprints, Shirt, Goal, ShoppingBag, ArrowUpLeft, Share2, Clock3, ArrowDownRight, ShieldCheck, Sparkles, BadgePercent, MapPin, Navigation, ExternalLink, ArrowUp, LayoutGrid, Images, MessageCircle, X, ChevronRight, ChevronLeft, CheckCircle2, Maximize2 };
const renderIcons = () => createIcons({ icons, attrs: { 'aria-hidden': 'true' } });
const root = document.documentElement;
const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];
const read = (key, fallback) => { try { return localStorage.getItem(key) || fallback; } catch { return fallback; } };
const write = (key, value) => { try { localStorage.setItem(key, value); } catch {} };
const text = {
  ar: { skip:'انتقل للمحتوى', collections:'المجموعات', gallery:'المعرض', visit:'موقعنا', contact:'تواصل معنا', heroLocation:'حلب · العزيزية', heroTitle:'تميّز في كل خطوة.', heroDesc:'أحذية رياضية، ألبسة شبابية ومستلزمات تمنحك حضورًا مختلفًا، في كل يوم وكل تحدٍ.', explore:'اكتشف المجموعات', share:'مشاركة', hours:'ساعات العمل: 1:00 ظهرًا – 11:00 مساءً', realCollection:'من داخل المتجر', shoes:'أحذية رياضية', clothes:'ألبسة شبابية', football:'أحذية كرة القدم', accessories:'مستلزمات رياضية', collectionTitle:'ما يناسب أسلوبك.', collectionDesc:'من الملعب إلى الشارع، اكتشف تشكيلات تجمع الراحة والأناقة.', everyday:'لليوم والتدريب', street:'أسلوب الشارع', pitch:'داخل الملعب', whyOg:'لماذا Og؟', whyTitle:'الجودة ليست تفصيلًا.', whyDesc:'تصاميم تجمع الراحة والأناقة، وتشكيلة مختارة بعناية بأسعار مدروسة.', original:'منتجات أصلية', selection:'تشكيلة عصرية', value:'قيمة مقابل الجودة', galleryTitle:'داخل Og Sports.', galleryDesc:'لقطات حقيقية من المتجر وتشكيلاتنا الرياضية والشبابية.', visitTitle:'ننتظرك في المتجر.', addressHeading:'العنوان', address:'حلب، العزيزية، خلف كنيسة الصليب (شارع الكتاب المقدس، أول مفرق على اليمين).', hoursHeading:'ساعات العمل', hoursText:'1:00 ظهرًا – 11:00 مساءً', directions:'الاتجاهات على الخريطة', connect:'تواصل معنا', contactTitle:'خطوتك القادمة تبدأ هنا.', contactDesc:'اكتشف قنوات التواصل الرسمية مع المتجر واحفظ بيانات الاتصال من بطاقة أعمالنا.', contactCard:'بطاقة التواصل الرسمية', light:'الوضع الفاتح', dark:'الوضع الداكن', close:'إغلاق', next:'الصورة التالية', prev:'الصورة السابقة', copy:'تم نسخ رابط الصفحة', shareUnavailable:'يمكنك نسخ الرابط من شريط العنوان.', backTop:'العودة للأعلى', mainNav:'التنقل الرئيسي', quickNav:'روابط سريعة', openImage:'فتح الصورة' },
  en: { skip:'Skip to content', collections:'Collections', gallery:'Gallery', visit:'Visit us', contact:'Contact us', heroLocation:'Aleppo · Al-Aziziyah', heroTitle:'Stand out with every step.', heroDesc:'Sports shoes, streetwear and essentials that bring a distinct presence to every day and every challenge.', explore:'Explore collections', share:'Share', hours:'Opening hours: 1:00 PM – 11:00 PM', realCollection:'Inside the store', shoes:'Sports shoes', clothes:'Streetwear', football:'Football boots', accessories:'Sports essentials', collectionTitle:'Find your style.', collectionDesc:'From the pitch to the street, discover collections that combine comfort and style.', everyday:'Everyday and training', street:'Street style', pitch:'On the pitch', whyOg:'Why Og?', whyTitle:'Quality is never a detail.', whyDesc:'Thoughtfully selected designs that bring together comfort, style and fair pricing.', original:'Original products', selection:'Contemporary selection', value:'Value for quality', galleryTitle:'Inside Og Sports.', galleryDesc:'Real photographs of our store, sportswear and streetwear collections.', visitTitle:'See you in store.', addressHeading:'Address', address:'Al-Aziziyah, Aleppo, behind the Church of the Cross (Bible Street, first turning on the right).', hoursHeading:'Opening hours', hoursText:'1:00 PM – 11:00 PM', directions:'Get directions', connect:'Get in touch', contactTitle:'Your next step starts here.', contactDesc:'Find our official contact channels and save our contact details from our business card.', contactCard:'Official business card', light:'Light mode', dark:'Dark mode', close:'Close', next:'Next image', prev:'Previous image', copy:'Page link copied', shareUnavailable:'Copy the link from your address bar.', backTop:'Back to top', mainNav:'Main navigation', quickNav:'Quick links', openImage:'Open image' }
};
const photos = [
  {file:'1.webp',ar:'واجهة متجر Og Sports',en:'Og Sports storefront'},
  {file:'2.webp',ar:'تشكيلة القبعات والمستلزمات',en:'Caps and accessories'},
  {file:'3.webp',ar:'جدار الأحذية الرياضية',en:'Sports footwear display'},
  {file:'4.webp',ar:'أحذية رياضية وشبابية',en:'Sports and lifestyle shoes'},
  {file:'5.webp',ar:'تشكيلة أحذية كرة القدم',en:'Football boots collection'},
  {file:'6.webp',ar:'تشكيلة الألبسة الشبابية',en:'Streetwear collection'}
];
const asset = file => `${import.meta.env.BASE_URL}images/${file}`;
let lang = read('og-language', 'ar') === 'en' ? 'en' : 'ar';
let theme = read('og-theme', 'dark') === 'light' ? 'light' : 'dark';
let index = 0, toastTimeout;
let lenis;
const dialog = $('#lightbox');
const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
const photoGrid = $('#gallery-grid');
photos.forEach((photo, i) => {
  const button = document.createElement('button');
  button.type = 'button'; button.className = 'gallery-item'; button.dataset.openImage = String(i);
  const img = document.createElement('img'); img.src = asset(photo.file); img.loading = 'lazy'; img.width = 400; img.height = 400; img.alt = photo[lang];
  const enlarge = document.createElement('span'); enlarge.className = 'gallery-icon'; enlarge.innerHTML = '<i data-lucide="maximize-2"></i>';
  button.append(img, enlarge); photoGrid.append(button);
});
function syncTheme() {
  root.dataset.theme = theme;
  $('meta[name="theme-color"]').content = theme === 'dark' ? '#111310' : '#f4f3ed';
  $('.theme-toggle').innerHTML = `<i data-lucide="${theme === 'dark' ? 'sun' : 'moon'}"></i>`;
  $('.theme-toggle').setAttribute('aria-label', text[lang][theme==='dark'?'light':'dark']);
  renderIcons();
}
function syncPhoto() {
  const photo = photos[index];
  $('#lightbox-img').src = asset(photo.file); $('#lightbox-img').alt = photo[lang];
  $('#image-caption').textContent = photo[lang]; $('#image-count').textContent = `${index+1} / ${photos.length}`;
}
function setLanguage(next) {
  lang = next; root.lang = next; root.dir = next === 'ar' ? 'rtl' : 'ltr';
  const t = text[next];
  $$('[data-i18n]').forEach(el => { const key=el.dataset.i18n; if(t[key])el.textContent=t[key]; });
  $('.language-toggle span').textContent=next==='ar'?'EN':'AR';
  $('.language-toggle').setAttribute('aria-label',next==='ar'?'English':'العربية');
  $('.lightbox-close').setAttribute('aria-label',t.close); $('.previous').setAttribute('aria-label',t.prev); $('.next').setAttribute('aria-label',t.next);
  $('.back-top').setAttribute('aria-label',t.backTop); $('.nav-links').setAttribute('aria-label',t.mainNav); $('.mobile-dock').setAttribute('aria-label',t.quickNav);
  $$('[data-open-image]').forEach(button => { const photo=photos[Number(button.dataset.openImage)]; button.setAttribute('aria-label',`${t.openImage}: ${photo[next]}`); const image=button.querySelector('img'); if(image) image.alt=photo[next]; });
  $('.hero-photo img').alt=photos[2][next]; $('.visit-photo img').alt=photos[0][next];
  $('.hero-visual').setAttribute('aria-label',t.realCollection); $('.strip').setAttribute('aria-label',t.collections); $('.manifesto').setAttribute('aria-label',t.whyOg);
  syncTheme(); if(dialog.open)syncPhoto(); write('og-language',next); ScrollTrigger.refresh();
}
$('.theme-toggle').addEventListener('click',()=>{ theme=theme==='dark'?'light':'dark'; write('og-theme',theme); syncTheme(); });
$('.language-toggle').addEventListener('click',()=>setLanguage(lang==='ar'?'en':'ar'));
function openPhoto(photoIndex) { index=photoIndex; syncPhoto(); dialog.showModal(); lenis?.stop(); document.body.style.overflow='hidden'; $('.lightbox-close').focus(); }
function movePhoto(offset) { index=(index+offset+photos.length)%photos.length; syncPhoto(); if(!motion.matches)gsap.fromTo($('#lightbox-img'),{opacity:.4,scale:.985},{opacity:1,scale:1,duration:.24,ease:'power2.out',overwrite:true}); }
$$('[data-open-image]').forEach(b=>b.addEventListener('click',()=>openPhoto(Number(b.dataset.openImage))));
$('.lightbox-close').addEventListener('click',()=>dialog.close());
$('.previous').addEventListener('click',()=>movePhoto(-1)); $('.next').addEventListener('click',()=>movePhoto(1));
dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close()});
dialog.addEventListener('close',()=>{document.body.style.overflow='';lenis?.start()});
dialog.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();movePhoto((e.key==='ArrowLeft')===(lang==='ar')?1:-1)}});
let touchX=0; $('.lightbox-stage').addEventListener('touchstart',e=>{touchX=e.changedTouches[0].clientX},{passive:true}); $('.lightbox-stage').addEventListener('touchend',e=>{const delta=e.changedTouches[0].clientX-touchX;if(Math.abs(delta)>50)movePhoto((delta<0)===(lang==='ar')?1:-1)},{passive:true});
function showToast(message) { const el=$('.toast'); el.querySelector('span').textContent=message; el.classList.add('active'); clearTimeout(toastTimeout); toastTimeout=setTimeout(()=>el.classList.remove('active'),3400); }
async function share() { const url=new URL(location.protocol==='file:'?'https://linqard.pages.dev/?id=Og-Sports':location.href);url.hash='';const data={title:'Og Sports — Only Greatness',url:url.href}; try{ if(navigator.share){await navigator.share(data);return} await navigator.clipboard.writeText(url.href);showToast(text[lang].copy); } catch(e){ if(e?.name==='AbortError')return;try{await navigator.clipboard.writeText(url.href);showToast(text[lang].copy)}catch{showToast(text[lang].shareUnavailable)} } }
$('#share').addEventListener('click',share); $('.share-secondary').addEventListener('click',share);
$('#year').textContent=String(new Date().getFullYear());
gsap.registerPlugin(ScrollTrigger);
setLanguage(lang);
const match = gsap.matchMedia();
match.add('(prefers-reduced-motion: no-preference)',()=>{
  const tl=gsap.timeline({defaults:{duration:.7,ease:'power3.out'}});
  tl.from('.hero-copy .location-tag',{opacity:0,y:16}).from('.hero-title>span',{opacity:0,y:34,stagger:.12},'-=.48').from(['.hero-arabic','.hero-description','.hero-actions','.hero-note'],{opacity:0,y:18,stagger:.09},'-=.42').from('.hero-visual',{opacity:0,scale:.96},'0.12');
  $$('.reveal').forEach(el=>gsap.from(el,{scrollTrigger:{trigger:el,start:'top 94%',once:true},opacity:0,y:24,duration:.72,ease:'power3.out',clearProps:'opacity,transform'}));
  const desktop=window.matchMedia('(min-width: 761px) and (pointer: fine)');
  const desktopMotion=()=>{if(!desktop.matches)return;lenis=new Lenis({duration:1.05,anchors:{offset:-20},autoRaf:false,smoothWheel:true});const tick=t=>lenis?.raf(t*1000);lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(tick);const parallax=gsap.to('.hero-photo img',{scale:1.1,yPercent:3,ease:'none',scrollTrigger:{trigger:'.hero-inner',start:'top top',end:'bottom top',scrub:.7}});const visual=$('.hero-visual');const stamp=$('.hero-stamp');const move=e=>{const rect=visual.getBoundingClientRect();gsap.to(stamp,{x:(e.clientX-rect.left-rect.width/2)*.05,y:(e.clientY-rect.top-rect.height/2)*.05,duration:.55,ease:'power2.out',overwrite:true})};const reset=()=>gsap.to(stamp,{x:0,y:0,duration:.7,overwrite:true});visual.addEventListener('pointermove',move);visual.addEventListener('pointerleave',reset);return ()=>{gsap.ticker.remove(tick);lenis?.destroy();lenis=undefined;parallax.kill();visual.removeEventListener('pointermove',move);visual.removeEventListener('pointerleave',reset)};};
  return desktopMotion();
});
function updateProgress(){const max=document.documentElement.scrollHeight-window.innerHeight;$('.progress').style.transform=`scaleX(${max>0?Math.max(0,Math.min(1,window.scrollY/max)):0})`};window.addEventListener('scroll',updateProgress,{passive:true});window.addEventListener('resize',updateProgress);updateProgress();
