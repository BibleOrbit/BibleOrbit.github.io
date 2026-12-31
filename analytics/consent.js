/* Bible Orbit public-site analytics. No external scripts before opt-in. */
(() => {
  'use strict';
  const ORIGIN='https://bibleorbit.org', KEY='orbit.analytics.consent.v1', ID='G-7MMLZN1PBZ';
  if(location.origin!==ORIGIN || window.top!==window.self) return;
  const PUBLIC=new Set(['/','/bible-reading-plan/','/daily-scripture/','/bible-in-a-year/']);
  const SAFE_KEYS=new Set([KEY,'orbit_entry_language_choice_v1']);
  const SETTINGS='/privacy/analytics/';
  const normalizePath=()=>location.pathname.replace(/\/?$/,'/');
  const p=()=>normalizePath();
  const privacySignal=()=>navigator.globalPrivacyControl===true||['1','yes'].includes(String(navigator.doNotTrack||window.doNotTrack||'').toLowerCase())||['1','yes'].includes(String(navigator.msDoNotTrack||'').toLowerCase());
  const getChoice=()=>{try{return localStorage.getItem(KEY)}catch{return null}};
  const remember=choice=>{try{localStorage.setItem(KEY,choice);return localStorage.getItem(KEY)===choice}catch{return false}};
  function cleanStorage(){
    // Fail closed if there is ANY retained app/account/guest/session data.
    // Names only, never inspect any stored account values.
    try{
      for(const storage of [localStorage,sessionStorage])for(let i=0;i<storage.length;i++){
        if(!SAFE_KEYS.has(storage.key(i)))return false;
      }
      return true;
    }catch{return false}
  }
  function safeReferrer(){
    if(!document.referrer)return '';
    let url;try{url=new URL(document.referrer)}catch{return null}
    if(url.protocol!=='https:'||url.username||url.password||url.port||url.pathname!=='/'||url.search||url.hash)return null;
    const hosts={
      google:['google.com','www.google.com','google.com.mx','www.google.com.mx','google.com.br','www.google.com.br','google.co.uk','www.google.co.uk'],
      youtube:['youtube.com','www.youtube.com','m.youtube.com','youtu.be'],
      instagram:['instagram.com','www.instagram.com','l.instagram.com'],
      facebook:['facebook.com','www.facebook.com','m.facebook.com','l.facebook.com','lm.facebook.com'],
      tiktok:['tiktok.com','www.tiktok.com','m.tiktok.com'],
      x:['x.com','www.x.com','twitter.com','t.co'],
      pinterest:['pinterest.com','www.pinterest.com','pin.it'],
      bluesky:['bsky.app','www.bsky.app'], reddit:['reddit.com','www.reddit.com','old.reddit.com'],
      threads:['threads.net','www.threads.net','threads.com','www.threads.com']
    };
    const refs={google:'https://www.google.com/',youtube:'https://www.youtube.com/',instagram:'https://www.instagram.com/',facebook:'https://www.facebook.com/',tiktok:'https://www.tiktok.com/',x:'https://x.com/',pinterest:'https://www.pinterest.com/',bluesky:'https://bsky.app/',reddit:'https://www.reddit.com/',threads:'https://www.threads.net/'};
    if(url.origin===ORIGIN)return '';
    const key=Object.keys(hosts).find(key=>hosts[key].includes(url.hostname));
    return key?refs[key]:null;
  }
  function eligible(){
    // No query fragments (even campaign parameters), no detailed referrer,
    // no reader/profile storage, and never the application or its routes.
    return PUBLIC.has(p())&&!location.search&&!location.hash&&cleanStorage()&&safeReferrer()!==null;
  }
  const texts={
    en:['Optional website analytics','Allow Google Analytics to measure public visits using basic browser information and approximate location. No ads, account details or reading history. Optional.','Allow analytics','Decline','Analytics settings','Analytics is off because of your browser privacy setting.','Privacy details','Your browser could not save a choice. Analytics stays off.'],
    es:['Analítica web opcional','Permite a Google Analytics medir visitas públicas mediante datos básicos del navegador y ubicación aproximada. Sin anuncios, datos de cuenta ni historial de lectura. Es opcional.','Permitir analítica','Rechazar','Opciones de analítica','La analítica está desactivada por la configuración de privacidad de tu navegador.','Detalles de privacidad','El navegador no pudo guardar tu elección. La analítica sigue desactivada.'],
    pt:['Análise opcional do site','Permita que o Google Analytics meça visitas públicas usando dados básicos do navegador e localização aproximada. Sem anúncios, dados da conta ou histórico de leitura. É opcional.','Permitir análise','Recusar','Preferências de análise','A análise está desativada pela configuração de privacidade do navegador.','Detalhes de privacidade','O navegador não conseguiu salvar a escolha. A análise continua desativada.'],
    fr:['Analyse web facultative','Autorisez Google Analytics à mesurer les visites publiques avec des informations de navigateur et une localisation approximative. Sans publicité, données de compte ni historique de lecture. Facultatif.','Autoriser','Refuser','Paramètres d’analyse','L’analyse est désactivée par les réglages de confidentialité de votre navigateur.','Confidentialité','Votre choix n’a pas pu être enregistré. L’analyse reste désactivée.'],
    nl:['Optionele websiteanalyse','Sta Google Analytics toe openbare bezoeken te meten met basisbrowsergegevens en een geschatte locatie. Geen advertenties, accountgegevens of leesgeschiedenis. Optioneel.','Analyse toestaan','Weigeren','Analyse-instellingen','Analyse is uitgeschakeld door de privacy-instelling van uw browser.','Privacyinformatie','Keuze kon niet worden opgeslagen. Analyse blijft uit.'],
    id:['Analitik situs opsional','Izinkan Google Analytics mengukur kunjungan publik menggunakan informasi dasar peramban dan perkiraan lokasi. Tanpa iklan, data akun, atau riwayat membaca. Opsional.','Izinkan analitik','Tolak','Pengaturan analitik','Analitik dinonaktifkan oleh pengaturan privasi peramban.','Detail privasi','Pilihan tidak dapat disimpan. Analitik tetap nonaktif.'],
    ru:['Необязательная веб-аналитика','Разрешите Google Analytics измерять посещения общедоступных страниц с помощью основных данных браузера и примерного местоположения. Без рекламы, данных аккаунта и истории чтения. Необязательно.','Разрешить','Отклонить','Настройки аналитики','Аналитика отключена настройками конфиденциальности браузера.','Конфиденциальность','Не удалось сохранить выбор. Аналитика остаётся отключённой.'],
    ms:['Analitik laman web pilihan','Benarkan Google Analytics mengukur lawatan awam menggunakan maklumat asas pelayar dan lokasi anggaran. Tiada iklan, butiran akaun atau sejarah bacaan. Pilihan.','Benarkan analitik','Tolak','Tetapan analitik','Analitik dimatikan oleh tetapan privasi pelayar.','Butiran privasi','Pilihan tidak dapat disimpan. Analitik kekal dimatikan.']
  };
  const aliases={eng:'en',spa:'es',por:'pt',fra:'fr',fre:'fr',nld:'nl',dut:'nl',ind:'id',rus:'ru',zsm:'ms',msa:'ms',may:'ms'};
  function language(){
    for(const candidate of [document.documentElement.lang,navigator.language]){
      const c=String(candidate||'').toLowerCase().split('-')[0];
      if(texts[aliases[c]||c])return aliases[c]||c;
    }
    return 'en';
  }
  let tag=null,active=false,expanded=false,ui=null,currentLang='',storageFailed=false;
  const choiceAllowed=()=>!privacySignal()&&getChoice()==='granted'&&!storageFailed;
  const settingsPage=()=>p()===SETTINGS;
  function clearAnalyticsCookies(){
    try{
      for(const name of document.cookie.split(';').map(c=>c.trim().split('=')[0]).filter(k=>k.startsWith('bo_analytics_'))){
        document.cookie=name+'=; Max-Age=0; path=/; Secure; SameSite=Lax';
      }
    }catch{}
  }
  function stop(reload=false){
    const wasActive=active;
    if(wasActive){
      const block=document.createElement('meta');
      block.httpEquiv='Content-Security-Policy';
      block.content="connect-src 'none'; img-src 'self' data:; frame-src 'none'; script-src 'self'; form-action 'self'";
      document.head.appendChild(block);
    }
    window['ga-disable-'+ID]=true;
    if(window.gtag)window.gtag('consent','update',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    active=false;tag?.remove();tag=null;
    clearAnalyticsCookies();
    // A loaded third-party tag cannot be un-executed. Remove the whole static
    // document context; the saved choice/guard prevents reinitialization.
    if(wasActive&&reload)location.reload();
  }
  function start(){
    if(!eligible()||!choiceAllowed()){if(active)stop(true);return}
    if(active)return;
    active=true;
    window['ga-disable-'+ID]=false;
    window.dataLayer=[];
    function gtag(){window.dataLayer.push(arguments)}
    window.gtag=gtag;
    const denied={analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'};
    const pageFields={page_location:ORIGIN+'/',page_referrer:safeReferrer()||'',page_title:'Bible Orbit'};
    gtag('consent','default',denied);
    gtag('set','ads_data_redaction',true);
    gtag('set','url_passthrough',false);
    gtag('set',pageFields);
    gtag('set',{cookie_expires:0,cookie_update:false,cookie_prefix:'bo_analytics',cookie_domain:'none',cookie_flags:'SameSite=Lax;Secure'});
    gtag('consent','update',{...denied,analytics_storage:'granted'});
    gtag('js',new Date());
    gtag('config',ID,{...pageFields,send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false,cookie_expires:0,cookie_update:false,cookie_prefix:'bo_analytics',cookie_domain:'none',cookie_flags:'SameSite=Lax;Secure'});
    gtag('event','page_view',pageFields);
    tag=document.createElement('script');tag.async=true;tag.referrerPolicy='no-referrer';
    tag.src='https://www.googletagmanager.com/gtag/js?id='+ID;
    document.head.appendChild(tag);
  }
  function render(){
    const showController=PUBLIC.has(p())||settingsPage();
    if(!showController){ui?.remove();ui=null;return}
    const lang=language(),w=texts[lang]; currentLang=lang;
    if(!ui){ui=document.createElement('aside');ui.className='bo-analytics-choice';ui.setAttribute('aria-label',w[0]);document.body.appendChild(ui)}
    ui.replaceChildren();
    ui.classList.toggle('bo-analytics-inline',settingsPage());
    const toggle=document.createElement('button');
    toggle.type='button';toggle.className='bo-analytics-toggle';toggle.textContent=w[4];toggle.setAttribute('aria-expanded',String(expanded||settingsPage()));toggle.setAttribute('aria-controls','bo-analytics-panel');
    toggle.onclick=()=>{expanded=!expanded;render();if(expanded)ui.querySelector('.bo-analytics-allow:not(:disabled),.bo-analytics-deny')?.focus()};
    if(!settingsPage())ui.appendChild(toggle);
    if(!(expanded||settingsPage()))return;
    const panel=document.createElement('section');panel.id='bo-analytics-panel';panel.className='bo-analytics-panel';panel.setAttribute('aria-label',w[0]);
    const h=document.createElement('strong');h.textContent=w[0];
    const desc=document.createElement('p');desc.textContent=privacySignal()?w[5]:storageFailed?w[7]:w[1];
    const controls=document.createElement('div');controls.className='bo-analytics-buttons';
    const allow=document.createElement('button');allow.type='button';allow.className='bo-analytics-allow';allow.textContent=w[2];allow.disabled=privacySignal();
    const deny=document.createElement('button');deny.type='button';deny.className='bo-analytics-deny';deny.textContent=w[3];deny.setAttribute('aria-pressed',String(getChoice()==='denied'||privacySignal()));allow.setAttribute('aria-pressed',String(choiceAllowed()));
    function choose(value){
      if(value==='granted'&&privacySignal())return;
      storageFailed=!remember(value);
      expanded=settingsPage()||storageFailed;
      if(value==='denied'||storageFailed)stop(true);else start();
      render(); if(!expanded)ui?.querySelector('.bo-analytics-toggle')?.focus();
    }
    allow.onclick=()=>choose('granted');deny.onclick=()=>choose('denied');
    controls.append(allow,deny);
    const details=document.createElement('a');details.href=SETTINGS;details.textContent=w[6];
    panel.append(h,desc,controls);if(!settingsPage())panel.append(details);ui.append(panel);
  }
  function sync(){
    if(eligible()&&choiceAllowed())start();else if(active)stop(true);
    if(!PUBLIC.has(p())&&!settingsPage()){ui?.remove();ui=null;return}
    if(!ui||currentLang!==language())render();
  }
  function init(){
    window['ga-disable-'+ID]=true;
    if(privacySignal()){remember('denied');clearAnalyticsCookies()}
    expanded=!['granted','denied'].includes(getChoice())&&!privacySignal();
    render();start();
    window.addEventListener('storage',e=>{if(e.key===KEY){storageFailed=false;expanded=false;render()}sync()});
    window.addEventListener('focus',sync);window.addEventListener('popstate',sync);window.addEventListener('hashchange',sync);
    window.addEventListener('pageshow',sync);
    // This is a public static document, not an app SPA. Do not track navigation.
    window.setInterval(()=>{if(active&&!eligible())stop(true)},1000);
    new MutationObserver(()=>{if(currentLang!==language())render()}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
