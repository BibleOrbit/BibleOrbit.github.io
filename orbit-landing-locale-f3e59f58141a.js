(()=>{const ENTRY_PREFERENCE_KEY = 'orbit_entry_language_choice_v1';
const BROWSER_ALIASES = {
    eng: 'en', spa: 'es', por: 'pt', fr: 'fra', fre: 'fra', ru: 'rus', nl: 'nld', dut: 'nld',
    id: 'ind', in: 'ind', ms: 'zsm', msa: 'zsm', may: 'zsm', ar: 'arb', ara: 'arb',
    as: 'asm', bs: 'bos', bg: 'bul', bn: 'ben', ce: 'che', ny: 'nya', gu: 'guj',
    ha: 'hau', he: 'heb', iw: 'heb', hi: 'hin', hu: 'hun', ig: 'ibo', kn: 'kan',
    ln: 'lin', ml: 'mal', mr: 'mar', ne: 'npi', or: 'ory', pa: 'pan', so: 'som',
    sv: 'swe', ta: 'tam', te: 'tel', tk: 'tuk', ur: 'urd', vi: 'vie', yo: 'yor',
    'mn-mn': 'khk', 'uz-uz': 'uzn', 'az-ir': 'azb'
};
function matchLanguage(value, available) {
    const cleaned = String(value ?? '').trim().toLowerCase().replace(/_/g, '-');
    if (!/^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$/.test(cleaned))
        return null;
    const primary = cleaned.split('-')[0];
    for (const candidate of [cleaned, BROWSER_ALIASES[cleaned], primary, BROWSER_ALIASES[primary]]) {
        if (candidate && available.has(candidate))
            return candidate;
    }
    return null;
}
function resolveInitialLanguage(options, saved, link, deviceLanguages = []) {
    const available = new Set(options.map(option => String(option.value).trim().toLowerCase()));
    for (const candidate of [saved, link, ...deviceLanguages]) {
        const matched = matchLanguage(candidate, available);
        if (matched)
            return matched;
    }
    return available.has('en') ? 'en' : options[0]?.value || 'en';
}
function readEntryLanguage(options) {
    let saved = null, link = null;
    try {
        saved = localStorage.getItem(ENTRY_PREFERENCE_KEY);
    }
    catch { /* storage disabled */ }
    try {
        link = new URLSearchParams(location.search).get('lang');
    }
    catch { /* non-browser fixture */ }
    const languages = typeof navigator === 'undefined' ? [] : [...(navigator.languages || []), navigator.language].filter(Boolean);
    return resolveInitialLanguage(options, saved, link, languages);
}
function rememberEntryLanguage(language) {
    try {
        localStorage.setItem(ENTRY_PREFERENCE_KEY, language);
    }
    catch { /* storage disabled */ }
}

const copy={"en":["en","Read the Bible across seven streams","Follow a daily Bible reading plan, listen to Scripture where audio is available and revisit chapter summaries.","Open Bible Orbit","Find your reading rhythm","Choose a Bible reading plan","Daily Scripture in ten minutes","How to read the Bible in a year","Keep your place","Read as a guest, or sign in to save your progress across devices.","Privacy","Terms","Support","Choose language"],"es":["es","Lee la Biblia en siete corrientes","Sigue un plan de lectura diario, escucha las Escrituras cuando haya audio disponible y vuelve a los resúmenes de los capítulos.","Abrir Bible Orbit","Encuentra tu ritmo de lectura","Plan de lectura bíblica (en inglés)","Escrituras diarias (en inglés)","La Biblia en un año (en inglés)","Conserva tu progreso","Lee como invitado o inicia sesión para guardar tu progreso entre dispositivos.","Privacidad (inglés)","Términos (inglés)","Ayuda (inglés)","Elige un idioma"],"pt":["pt","Leia a Bíblia em sete correntes","Siga um plano de leitura diário, ouça as Escrituras quando houver áudio disponível e reveja os resumos dos capítulos.","Abrir Bible Orbit","Encontre seu ritmo de leitura","Plano de leitura bíblica (em inglês)","Escrituras diárias (em inglês)","A Bíblia em um ano (em inglês)","Guarde seu progresso","Leia como visitante ou entre na sua conta para salvar o progresso entre dispositivos.","Privacidade (inglês)","Termos (inglês)","Suporte (inglês)","Escolha o idioma"],"fra":["fr","Lisez la Bible en sept parcours","Suivez un plan de lecture quotidien, écoutez les Écritures lorsque l’audio est disponible et retrouvez les résumés des chapitres.","Ouvrir Bible Orbit","Trouvez votre rythme de lecture","Plan de lecture biblique (en anglais)","Écritures quotidiennes (en anglais)","La Bible en un an (en anglais)","Gardez votre progression","Lisez en tant qu’invité ou connectez-vous pour conserver votre progression sur vos appareils.","Confidentialité (anglais)","Conditions (anglais)","Assistance (anglais)","Choisir une langue"],"rus":["ru","Читайте Библию по семи потокам","Следуйте ежедневному плану чтения, слушайте Писание, когда доступна аудиоверсия, и возвращайтесь к кратким обзорам глав.","Открыть Bible Orbit","Найдите свой ритм чтения","План чтения Библии (на английском)","Ежедневное чтение (на английском)","Библия за год (на английском)","Сохраните свой прогресс","Читайте как гость или войдите в аккаунт, чтобы сохранять прогресс на разных устройствах.","Конфиденциальность (англ.)","Условия (англ.)","Поддержка (англ.)","Выберите язык"],"ind":["id","Baca Alkitab melalui tujuh jalur","Ikuti rencana bacaan harian, dengarkan Kitab Suci bila audio tersedia, dan baca kembali ringkasan pasal.","Buka Bible Orbit","Temukan ritme bacaan Anda","Rencana bacaan Alkitab (bahasa Inggris)","Bacaan harian (bahasa Inggris)","Alkitab dalam setahun (bahasa Inggris)","Simpan kemajuan Anda","Baca sebagai tamu atau masuk untuk menyimpan kemajuan di berbagai perangkat.","Privasi (Inggris)","Ketentuan (Inggris)","Dukungan (Inggris)","Pilih bahasa"],"nld":["nl","Lees de Bijbel in zeven leesstromen","Volg een dagelijks leesplan, luister naar de Schrift als audio beschikbaar is en lees hoofdstuksamenvattingen opnieuw.","Open Bible Orbit","Vind je leesritme","Bijbelleesplan (Engels)","Dagelijkse Schriftlezing (Engels)","De Bijbel in één jaar (Engels)","Bewaar je voortgang","Lees als gast of meld je aan om je voortgang op verschillende apparaten te bewaren.","Privacy (Engels)","Voorwaarden (Engels)","Hulp (Engels)","Kies een taal"]},catalog=[{"value":"en"},{"value":"es"},{"value":"pt"},{"value":"ace"},{"value":"arb"},{"value":"asm"},{"value":"azb"},{"value":"ben"},{"value":"bos"},{"value":"bul"},{"value":"cfm"},{"value":"che"},{"value":"ckb"},{"value":"cmn"},{"value":"crh"},{"value":"fra"},{"value":"gaz"},{"value":"gor"},{"value":"grc"},{"value":"guj"},{"value":"hak"},{"value":"hau"},{"value":"hch"},{"value":"heb"},{"value":"hil"},{"value":"hin"},{"value":"hne"},{"value":"hun"},{"value":"ibb"},{"value":"ibo"},{"value":"ind"},{"value":"kan"},{"value":"khk"},{"value":"kik"},{"value":"kor"},{"value":"lin"},{"value":"mal"},{"value":"mar"},{"value":"min"},{"value":"nch"},{"value":"nhe"},{"value":"nld"},{"value":"npi"},{"value":"nya"},{"value":"ory"},{"value":"pan"},{"value":"rus"},{"value":"shi"},{"value":"som"},{"value":"srn"},{"value":"swe"},{"value":"tam"},{"value":"tel"},{"value":"tuk"},{"value":"tyv"},{"value":"urd"},{"value":"uzn"},{"value":"vie"},{"value":"yor"},{"value":"zsm"}];
const selected=readEntryLanguage(catalog);
const c=copy[selected];
const params=new URLSearchParams();
const incoming=new URLSearchParams(location.search);
for(const key of ["utm_source","utm_medium","utm_campaign","utm_content","utm_term"]){if(incoming.has(key))params.set(key,incoming.get(key).slice(0,180));}
params.set("lang",selected);
const appHref="/app/?"+params.toString();
if(!c&&selected!=="en"){location.replace(appHref);return;}
if(!c)return;
document.documentElement.lang=c[0];
const main=document.querySelector("main");
if(!main)return;
const h1=main.querySelector("h1"),ps=main.querySelectorAll(":scope > p"),headings=main.querySelectorAll("h2"),cta=main.querySelector(".open-app"),guides=main.querySelectorAll(".guides a"),info=main.querySelectorAll("nav:not(.guides) a");
if(h1)h1.textContent=c[1];if(ps[0])ps[0].textContent=c[2];if(cta){cta.textContent=c[3];cta.href=appHref;}
if(headings[0])headings[0].textContent=c[4];guides.forEach((a,i)=>{if(c[5+i])a.textContent=c[5+i]});
if(headings[1])headings[1].textContent=c[8];if(ps[1])ps[1].textContent=c[9];info.forEach((a,i)=>{if(c[10+i])a.textContent=c[10+i]});
if(cta){const p=document.createElement("p");p.style.marginTop="14px";const label=document.createElement("label");label.textContent=c[13]+" ";const choices=document.createElement("select");choices.setAttribute("aria-label",c[13]);choices.style.padding="8px 12px";choices.style.font="inherit";
for(const [code,native] of [["en","English"],["es","Español"],["pt","Português"],["fra","Français"],["rus","Русский"],["ind","Bahasa Indonesia"],["nld","Nederlands"]]){const item=document.createElement("option");item.value=code;item.textContent=native;choices.append(item);}
choices.value=selected;choices.addEventListener("change",()=>{rememberEntryLanguage(choices.value);params.set("lang",choices.value);location.assign("/app/?"+params.toString());});label.append(choices);p.append(label);cta.insertAdjacentElement("afterend",p);}
})();