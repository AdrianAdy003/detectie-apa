// Configurație centrală a site-ului. Modifică aici datele firmei / domeniul.

// Domeniul canonic. De confirmat: varianta ASCII (detectieapa.ro) vs. cu diacritice.
export const SITE_URL = 'https://detectieapa.ro';

export const SITE_NAME = 'Detecție Apă';
// Numele de brand, folosit în conținutul orientat spre vizitator (nav, hero, articole).
export const COMPANY_NAME = 'Detecție Apă';

// Entitatea juridică care operează serviciul, sub numele de brand de mai sus.
// Folosită doar acolo unde e cerută identificarea legală (Termeni, Confidențialitate, footer, schema).
export const LEGAL_ENTITY_NAME = 'Scan Inspector SRL';
export const COMPANY_CUI = '55580088';

export const PHONE_DISPLAY = '0774 347 851';
export const PHONE_E164 = '+40774347851';
export const CONTACT_EMAIL = 'contact@detectieapa.ro';

// Numărul pentru WhatsApp, în format internațional fără "+" (cerut de wa.me).
export const WHATSAPP_NUMBER = '40774347851';
// Mesaj predefinit, cu spații pentru localitate și suprafață teren, ca să economisim un schimb de mesaje.
export const WHATSAPP_URL =
  'https://wa.me/40774347851?text=Bun%C4%83%2C%20vreau%20o%20detec%C8%9Bie.%20Localitate%3A%20___%2C%20suprafa%C8%9B%C4%83%20teren%20aprox.%3A%20___%20mp';

// Zone deservite — se pot extinde ulterior.
export const SERVICE_AREAS = ['Cluj', 'Alba', 'Mureș', 'Sibiu', 'Bistrița-Năsăud'];

// Adâncimea maximă orientativă până la care se poate detecta (fapt tehnic, nu marcă/model).
export const MAX_DEPTH_METERS = 300;

// Costul standard al unei evaluări (lei).
export const SERVICE_PRICE_LEI = 500;
// Ce include tariful: două scanări pe același teren, pentru a alege punctul optim.
export const SCANS_INCLUDED = 2;
// Taxa de transport peste raza inclusă (km față de Cluj-Napoca).
export const TRANSPORT_FREE_RADIUS_KM = 100;
export const TRANSPORT_FEE_LEI = 150;
export const FIELD_DURATION_TEXT = 'aproximativ o oră și jumătate';
export const REPORT_DELIVERY_TEXT = 'de regulă în aceeași zi, în format PDF';

export const COMPANY_ADDRESS_LOCALITY = 'Cluj-Napoca';
export const COMPANY_ADDRESS_COUNTRY = 'RO';

// Link către Profilul Google Business (folosit și pentru a cere recenzii clienților).
export const GOOGLE_BUSINESS_URL = 'https://g.page/r/Cf7mR1sR-H5LEBM/review';

// Ratingul de pe Google — se actualizează MANUAL dacă se schimbă.
export const GOOGLE_RATING = '5,0';

// Link către pagina de profil/rating Google Business (afișat pe badge-ul de rating).
export const GOOGLE_BUSINESS_PROFILE_URL = 'https://share.google/13FHH7vynMFg9xiFj';

// URL stabil al entității Google (Knowledge Graph ID al profilului), folosit în schema `sameAs`.
// Linkurile share.google redirecționează aici; ID-ul nu se schimbă, spre deosebire de parametrii din share.
export const GOOGLE_ENTITY_URL = 'https://www.google.com/search?kgmid=/g/11zxmb1r30';

// Program de lucru. Duminica: închis.
export const OPENING_HOURS = [
  { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '08:00', closes: '18:00' },
  { days: ['Saturday'], opens: '08:00', closes: '16:00' },
];
export const OPENING_HOURS_DISPLAY = 'L–V 8–18, S 8–16';
export const RESPONSE_TIME_TEXT = 'Răspundem în aceeași zi';

// Formular de contact — Web3Forms (gratuit, fără card). Obții cheia pe web3forms.com,
// introducând emailul firmei — primești access key-ul instant. Înlocuiește placeholder-ul de mai jos.
export const WEB3FORMS_ACCESS_KEY = 'ef72801e-385b-4484-b8e2-0320c67aaf13';

// Google Analytics (GA4). Se încarcă doar în build-ul de producție (nu la `npm run dev`).
export const GA_MEASUREMENT_ID = 'G-6VXZDHBC8Y';
