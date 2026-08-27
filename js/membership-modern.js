(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const hi={skip:'आवेदन पर जाएँ',orgLabel:'राष्ट्रीय पत्रकार संगठन',navBenefits:'सदस्य लाभ',navEligibility:'पात्रता',navProcess:'प्रक्रिया',navCredentials:'पहचान-पत्र',navFaq:'सवाल-जवाब',navVideos:'वीडियो',languageShort:'English',navJoin:'सदस्यता लें',heroEyebrow:'पेशेवर मीडिया सदस्यता · स्थापना 2016',heroTitle:'आपकी आवाज़ मायने रखती है।<br><em>उसे पहचान दीजिए।</em>',heroLead:'सत्यापित पहचान-पत्र, सार्थक पेशेवर संबंध और आजीवन मान्यता के साथ पत्रकारों व मीडिया पेशेवरों के देशव्यापी समुदाय से जुड़ें।',heroCta:'सदस्यता लें',heroSecondary:'सदस्यता के बारे में जानें',members:'मीडिया सदस्य',review:'सामान्य समीक्षा समय',lifetime:'आजीवन',validity:'एकमुश्त सदस्यता',conferenceAlt:'इंडियन प्रेस यूनियन का मीडिया सम्मेलन',cardAlt:'आईपीयू सदस्य पहचान-पत्र का नमूना',sampleCredential:'सदस्य पहचान-पत्र का नमूना',verifiedSeal:'सत्यापित<br>पहचान',applicationEyebrow:'आधिकारिक सदस्यता आवेदन',applicationTitle:'अपनी आईपीयू यात्रा<br><em>आज शुरू करें।</em>',applicationIntro:'अपनी सदस्यता चुनें और जरूरी जानकारी साझा करें। पहचान-पत्र जारी होने से पहले हमारी टीम हर आवेदन की समीक्षा करती है।',stepChoose:'सदस्यता चुनें',stepCurrent:'वर्तमान चरण',stepDetails:'पहचान संबंधी जानकारी',stepNext:'आवेदन के बाद मार्गदर्शन',stepVerified:'समीक्षा और सत्यापन',stepFinal:'अंतिम स्वीकृति',assuranceTitle:'व्यक्तिगत समीक्षा',assuranceText:'सत्यापन और आगे की प्रक्रिया में स्पष्ट मार्गदर्शन।',formStep:'3 में से चरण 1',formTitle:'सदस्यता आवेदन',formSub:'दो मिनट से भी कम समय में पूरा करें',selectMembership:'सदस्यता चुनें *',digital:'डिजिटल',digitalDetails:'₹999 · एकमुश्त · आजीवन',physical:'भौतिक',physicalDetails:'₹1,799 · मुद्रित कार्ड और स्टिकर',recommended:'सुझाया गया',fullName:'पूरा नाम *',mobile:'मोबाइल नंबर *',email:'ईमेल पता *',namePlaceholder:'अपना पूरा नाम लिखें',phonePlaceholder:'+91 98765 43210',emailPlaceholder:'आपका ईमेल पता',consent:'मैं पुष्टि करता/करती हूँ कि दी गई जानकारी सही है और समझता/समझती हूँ कि सदस्यता पहचान व आवेदन सत्यापन के अधीन है।',submit:'सुरक्षित रूप से सहेजें और आगे बढ़ें',secure:'जानकारी सुरक्षित',approval:'24 घंटे में समीक्षा',support:'सहायता उपलब्ध',whyEyebrow:'सदस्यता क्यों लें',whyTitle:'सिर्फ़ एक कार्ड नहीं।<br><em>आपके पेशे की मज़बूत नींव।</em>',whyIntro:'सदस्यता सत्यापित पहचान, सीखने के अवसर और राष्ट्रीय पेशेवर नेटवर्क को एक साथ लाती है—आज के मीडिया कार्य की वास्तविक जरूरतों के अनुरूप।',fieldAlt:'मैदान में रिपोर्टिंग करता पत्रकार',fieldLabel:'मैदानी पत्रकारिता',fieldTitle:'जहाँ आप काम करते हैं, वहीं भरोसेमंद पहचान',benefit1:'सत्यापित पेशेवर पहचान',benefit1Text:'असाइनमेंट, साक्षात्कार और पेशेवर आयोजनों में अपनी मीडिया भूमिका स्पष्ट रूप से प्रस्तुत करें।',benefit2:'आजीवन मान्यता',benefit2Text:'बिना वार्षिक नवीनीकरण के स्थायी सदस्यता प्रमाण-पत्र।',benefit3:'देशव्यापी संपर्क',benefit3Text:'भारत भर के पत्रकारों, रचनाकारों और मीडिया पेशेवरों से सार्थक संबंध बनाएँ।',benefit4:'सीख और पेशेवर विकास',benefit4Text:'व्यावहारिक प्रशिक्षण, संवाद और पेशेवर प्रगति के अवसर पाएँ।',eligibleEyebrow:'कौन आवेदन कर सकता है',eligibleTitle:'हर न्यूज़रूम के लिए<br><em>एक साझा समुदाय।</em>',eligibleIntro:'चाहे आप न्यूज़रूम में काम करते हों, स्वतंत्र रिपोर्टिंग करते हों या जनहित में विश्वसनीय मीडिया सामग्री बनाते हों—आपके दृष्टिकोण के लिए यहाँ स्थान है।',checkEligibility:'अपनी पात्रता जानें',role1:'रिपोर्टर और संवाददाता',role2:'स्वतंत्र पत्रकार',role3:'फोटो पत्रकार',role4:'संपादक और निर्माता',role5:'वीडियो पत्रकार',role6:'डिजिटल मीडिया रचनाकार',role7:'भावी मीडिया पेशेवर',certificateAlt:'आईपीयू आजीवन सदस्यता प्रमाण-पत्र',credentialEyebrow:'आपके पहचान-पत्र',credentialTitle:'स्पष्ट। सत्यापन योग्य।<br><em>पूरी तरह पेशेवर।</em>',credentialIntro:'स्वीकृति के बाद सदस्यों को ऐसे पहचान-पत्र मिलते हैं जो पेशेवर पहचान और विश्वसनीय रिकॉर्ड सत्यापन के लिए बनाए गए हैं।',cred1:'फोटो प्रेस पहचान-पत्र',cred1Text:'नाम, सदस्य संख्या, भूमिका और कार्य क्षेत्र',cred2:'आजीवन प्रमाण-पत्र',cred2Text:'स्वीकृति के बाद आपके नाम से जारी',cred3:'ऑनलाइन सत्यापन',cred3Text:'सदस्यता जाँचने का डिजिटल माध्यम',cred4:'भौतिक किट का विकल्प',cred4Text:'मुद्रित कार्ड और आधिकारिक प्रेस वाहन स्टिकर',processEyebrow:'प्रक्रिया कैसे काम करती है',processTitle:'तीन आसान चरण।<br><em>एक स्थायी पहचान।</em>',process1:'ऑनलाइन आवेदन करें',process1Text:'योजना चुनें और अपनी बुनियादी संपर्क जानकारी दें।',process2:'सत्यापन पूरा करें',process2Text:'हमारी टीम पहचान और पात्रता समीक्षा में आपका मार्गदर्शन करेगी।',process3:'पहचान-पत्र प्राप्त करें',process3Text:'स्वीकृति के बाद चुनी गई योजना के अनुसार आपके पहचान-पत्र तैयार किए जाएँगे।',teamAlt:'इंडियन प्रेस यूनियन का सदस्य समुदाय',impactEyebrow:'सक्रिय समुदाय',impactTitle:'मज़बूत पत्रकारिता की शुरुआत<br><em>मज़बूत संबंधों से होती है।</em>',impactText:'आईपीयू कार्यक्रम विभिन्न क्षेत्रों, माध्यमों और अनुभव स्तरों के पेशेवरों को प्रशिक्षण, न्यूज़रूम संवाद, सम्मान और आपसी सहयोग के लिए साथ लाते हैं।',registeredMembers:'पंजीकृत सदस्य',nationalNetwork:'देशव्यापी पेशेवर नेटवर्क',memberRating:'सदस्य रेटिंग',faqEyebrow:'आपके सवाल, हमारे जवाब',faqTitle:'जुड़ने से पहले<br><em>ज़रूरी जानकारी।</em>',faqIntro:'आईपीयू सदस्यता, सत्यापन और पहचान-पत्र से जुड़ी सभी महत्वपूर्ण बातें।',faq1:'क्या आईपीयू सरकारी संस्था है?',faq1Text:'नहीं। इंडियन प्रेस यूनियन एक स्वतंत्र पेशेवर मीडिया सदस्यता संगठन है। इसकी सदस्यता सरकारी प्रेस मान्यता या किसी वैधानिक अधिकार का प्रतिनिधित्व नहीं करती।',faq2:'स्वीकृत सदस्यों को क्या मिलता है?',faq2Text:'स्वीकृत सदस्यों को प्रेस पहचान-पत्र, आजीवन सदस्यता प्रमाण-पत्र और ऑनलाइन सत्यापन रिकॉर्ड मिलता है। भौतिक योजना के सदस्यों को योजना में शामिल मुद्रित सामग्री भी मिलती है।',faq3:'कौन आवेदन कर सकता है?',faq3Text:'भारत भर के रिपोर्टर, स्वतंत्र पत्रकार, फोटोग्राफर, वीडियो पत्रकार, संपादक, डिजिटल रचनाकार और भावी मीडिया पेशेवर आवेदन कर सकते हैं।',faq4:'समीक्षा में कितना समय लगता है?',faq4Text:'जरूरी पहचान संबंधी जानकारी मिलने के बाद सामान्यतः 24 घंटे में आवेदन की समीक्षा होती है। अतिरिक्त सत्यापन होने पर अधिक समय लग सकता है।',faq5:'क्या सदस्यता वास्तव में आजीवन है?',faq5Text:'हाँ। यह एकमुश्त शुल्क वाली आजीवन सदस्यता है और इसका कोई वार्षिक सदस्यता नवीनीकरण शुल्क नहीं है।',networkAlt:'संपर्क बनाते आईपीयू सदस्य',videoEyebrow:'सदस्यों की आवाज़',videoTitle:'वास्तविक अनुभव।<br><em>एक विश्वसनीय समुदाय।</em>',videoIntro:'पाँच सदस्यों के छोटे और वास्तविक अनुभव देखें—हर वीडियो इसी पेज पर चलता है।',videoFeatured:'विशेष सदस्य अनुभव',video1Title:'मैदानी कार्य में सत्यापित पहचान क्यों मायने रखती है',videoFeaturedText:'पेशेवर पहचान और समुदाय के बारे में एक आईपीयू सदस्य का वास्तविक अनुभव।',videoPlay:'सदस्य अनुभव चलाएँ',videoShorts:'और सदस्य वीडियो',videoMember:'सत्यापित आईपीयू सदस्य',video2Title:'इंडियन प्रेस यूनियन के साथ मेरा अनुभव',video3Title:'एक सदस्य का वास्तविक अनुभव',video4Title:'सदस्यता पर ईमानदार प्रतिक्रिया',video5Title:'आईपीयू समुदाय की एक पेशेवर आवाज़',videoThumbAlt:'आईपीयू सदस्य का वीडियो अनुभव',videoClose:'वीडियो बंद करें',videoModalEyebrow:'सदस्य वीडियो',videoModalTitle:'आईपीयू सदस्य का अनुभव',videoModalText:'एक वास्तविक सदस्य अनुभव, जो आईपीयू सदस्यता वेबसाइट छोड़े बिना यहीं प्रस्तुत है।',videoLocalPlayback:'इसी पेज पर सीधे चलता है',finalEyebrow:'आपकी अगली पेशेवर यात्रा',finalTitle:'आपके काम की अपनी आवाज़ है।<br><em>उसे मान्यता दीजिए।</em>',finalText:'एक विश्वसनीय और आपस में जुड़े राष्ट्रीय मीडिया समुदाय का हिस्सा बनें।',finalCta:'अपना आवेदन शुरू करें',footerTag:'स्वतंत्र आवाज़ें। साझा उद्देश्य।',footerExplore:'जानकारी',footerMembership:'सदस्यता',footerApply:'अभी आवेदन करें',footerContact:'सहायता',disclaimer:'इंडियन प्रेस यूनियन एक स्वतंत्र पेशेवर मीडिया सदस्यता संगठन है। सदस्यता और पहचान-पत्र केवल संगठनात्मक सदस्यता दर्शाते हैं; वे सरकारी मान्यता या किसी वैधानिक अधिकार का प्रतिनिधित्व नहीं करते।',rights:'सर्वाधिकार सुरक्षित',whatsapp:'सहायता चाहिए?'};
Object.assign(hi,{videoControlsAria:'वीडियो स्लाइडर नियंत्रण',videoPrevAria:'पिछले वीडियो',videoNextAria:'अगले वीडियो',heroDesk:'प्रेस डेस्क',heroPhotoLabel:'राष्ट्रीय मीडिया समुदाय',heroPhotoTitle:'जहाँ पेशेवर आवाज़ें जुड़ती हैं',heroNetworkLabel:'प्रत्यक्ष संवाद',heroSignal:'भारत भर में जुड़ा नेटवर्क',videoSeries:'अनुभव 02—05'});
const en={};$$('[data-t]').forEach(el=>en[el.dataset.t]=el.textContent);$$('[data-t-html]').forEach(el=>en[el.dataset.tHtml]=el.innerHTML);$$('[data-placeholder]').forEach(el=>en[el.dataset.placeholder]=el.placeholder);$$('[data-alt]').forEach(el=>en[el.dataset.alt]=el.alt);$$('[data-t-aria]').forEach(el=>en[el.dataset.tAria]=el.getAttribute('aria-label'));
let language=null;
const setLanguage=(lang,scroll=true)=>{language=lang;localStorage.setItem('ipuLanguage',lang);document.documentElement.lang=lang;document.body.classList.toggle('lang-hi',lang==='hi');const copy=lang==='hi'?hi:en;$$('[data-t]').forEach(el=>{const v=copy[el.dataset.t];if(v!==undefined)el.textContent=v});$$('[data-t-html]').forEach(el=>{const v=copy[el.dataset.tHtml];if(v!==undefined)el.innerHTML=v});$$('[data-placeholder]').forEach(el=>{const v=copy[el.dataset.placeholder];if(v!==undefined)el.placeholder=v});$$('[data-alt]').forEach(el=>{const v=copy[el.dataset.alt];if(v!==undefined)el.alt=v});$$('[data-t-aria]').forEach(el=>{const v=copy[el.dataset.tAria];if(v!==undefined)el.setAttribute('aria-label',v)});document.title=lang==='hi'?'इंडियन प्रेस यूनियन — सदस्यता':'Indian Press Union — Membership';$('#language-gate').classList.add('hidden');document.body.removeAttribute('data-language-pending');document.body.removeAttribute('inert');if(scroll)requestAnimationFrame(positionForm)};
const headerOffset=()=>($('.site-header')?.offsetHeight||0)+12;
const scrollToForm=(behavior='auto')=>{const f=$('#join-form');if(!f)return;const header=headerOffset(),rect=f.getBoundingClientRect(),absoluteTop=rect.top+scrollY,available=Math.max(0,innerHeight-header-12),breathingRoom=rect.height<=available?Math.max(8,(available-rect.height)/2):8,top=Math.max(0,absoluteTop-header-breathingRoom);scrollTo({top,behavior})};
const positionForm=()=>{scrollToForm('auto');requestAnimationFrame(()=>scrollToForm('auto'));setTimeout(()=>scrollToForm(matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'),180)};
const showLanguageGate=(resetPosition=true)=>{language=null;const gate=$('#language-gate');gate.classList.remove('hidden');document.body.setAttribute('data-language-pending','true');if(resetPosition)scrollTo({top:0,behavior:'auto'});setTimeout(()=>gate.querySelector('[data-language]')?.focus(),60)};
$$('[data-language]').forEach(b=>b.addEventListener('click',()=>setLanguage(b.dataset.language,true)));
$('.language-switch').addEventListener('click',()=>showLanguageGate(false));
const toggle=$('.menu-toggle'),nav=$('#site-nav');toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',open)});nav.addEventListener('click',e=>{if(e.target.closest('a')){nav.classList.remove('open');toggle.setAttribute('aria-expanded','false')}});
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;const target=$(a.getAttribute('href'));if(!target)return;e.preventDefault();target.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',block:'start'})});
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:.08});$$('.reveal').forEach(el=>observer.observe(el));
const form=$('#join-form');const requestedPlan=new URLSearchParams(location.search).get('plan');if(requestedPlan){const option=form.querySelector(`[name="plan"][value="${requestedPlan==='digital'?'digital':'physical'}"]`);if(option)option.checked=true}form.addEventListener('submit',e=>{e.preventDefault();if(!form.reportValidity())return;const data=Object.fromEntries(new FormData(form));localStorage.setItem('ipuApplicationDraft',JSON.stringify({name:data.name,email:data.email,phone:data.phone,plan:data.plan,savedAt:new Date().toISOString()}));$('.form-status').textContent=language==='hi'?'✓ आवेदन का प्रारूप सुरक्षित है। सत्यापन और अगले चरण के लिए आपकी जानकारी तैयार है।':'✓ Application draft saved. Your details are ready for verification and the next step.';form.querySelector('button[type="submit"] span').textContent=language==='hi'?'आवेदन सुरक्षित हुआ':'Application saved'});
const videoRail=$('#video-rail'),videoLightbox=$('#video-lightbox'),memberVideo=$('#member-video'),videoClose=$('.video-close');
let lastVideoTrigger=null,videoHideTimer=0;
const openMemberVideo=trigger=>{
  if(!trigger||!videoLightbox||!memberVideo)return;
  clearTimeout(videoHideTimer);lastVideoTrigger=trigger;
  memberVideo.poster=trigger.dataset.videoPoster||'';
  memberVideo.src=trigger.dataset.videoSrc;
  videoLightbox.hidden=false;
  videoLightbox.setAttribute('aria-hidden','false');
  document.body.classList.add('video-open');
  requestAnimationFrame(()=>videoLightbox.classList.add('show'));
  memberVideo.load();
  const playback=memberVideo.play();if(playback?.catch)playback.catch(()=>{});
  setTimeout(()=>videoClose?.focus(),80);
};
const closeMemberVideo=()=>{
  if(!videoLightbox||videoLightbox.hidden)return;
  memberVideo.pause();videoLightbox.classList.remove('show');videoLightbox.setAttribute('aria-hidden','true');
  document.body.classList.remove('video-open');
  videoHideTimer=setTimeout(()=>{memberVideo.removeAttribute('src');memberVideo.removeAttribute('poster');memberVideo.load();videoLightbox.hidden=true;lastVideoTrigger?.focus();},260);
};
$$('[data-video-src]').forEach(trigger=>trigger.addEventListener('click',()=>openMemberVideo(trigger)));
$$('[data-video-close]').forEach(button=>button.addEventListener('click',closeMemberVideo));
const videoPrev=$('[data-video-prev]'),videoNext=$('[data-video-next]'),videoPage=$('[data-video-page]');
const videoRailPageSize=()=>Math.max(1,videoRail?.clientHeight||0);
const updateVideoRailControls=()=>{
  if(!videoRail||!videoPrev||!videoNext)return;
  const max=Math.max(0,videoRail.scrollHeight-videoRail.clientHeight);
  const page=max>2&&videoRail.scrollTop>max*.5?2:1;
  if(videoPage)videoPage.textContent=`${page} / 2`;
  videoPrev.disabled=videoRail.scrollTop<=2;
  videoNext.disabled=videoRail.scrollTop>=max-2;
};
videoPrev?.addEventListener('click',()=>videoRail?.scrollBy({top:-videoRailPageSize(),behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'}));
videoNext?.addEventListener('click',()=>videoRail?.scrollBy({top:videoRailPageSize(),behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'}));
videoRail?.addEventListener('scroll',()=>requestAnimationFrame(updateVideoRailControls),{passive:true});
addEventListener('resize',updateVideoRailControls,{passive:true});
requestAnimationFrame(updateVideoRailControls);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!videoLightbox?.hidden)closeMemberVideo()});

// Independent hero image rotations. This affects only images inside the two existing visual containers.
const heroSlideshows=$$('[data-hero-slideshow]');
heroSlideshows.forEach((stack,index)=>{
  const slides=$$('.hero-slide',stack);
  if(slides.length<2)return;
  let current=Math.max(0,slides.findIndex(slide=>slide.classList.contains('is-active')));
  const interval=Math.max(4200,Number(stack.dataset.interval)||6000);
  // Give the second container a small phase offset so both slideshows do not change together.
  const phaseOffset=index===0?0:1700;
  const advance=()=>{
    const previous=slides[current];
    current=(current+1)%slides.length;
    const next=slides[current];
    previous.classList.add('is-leaving');
    previous.classList.remove('is-active');
    next.classList.remove('is-leaving');
    next.classList.add('is-active');
    setTimeout(()=>previous.classList.remove('is-leaving'),1250);
  };
  let timer;
  const start=()=>{if(timer||matchMedia('(prefers-reduced-motion:reduce)').matches)return;timer=setInterval(advance,interval)};
  const stop=()=>{if(timer){clearInterval(timer);timer=undefined}};
  setTimeout(start,phaseOffset);
  document.addEventListener('visibilitychange',()=>document.hidden?stop():start());
});
showLanguageGate(true);addEventListener('pageshow',event=>{if(event.persisted)showLanguageGate(true)});
})();
