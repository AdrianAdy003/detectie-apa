// Categoriile blogului. Ordinea de aici e ordinea secțiunilor de pe /blog/.
export const BLOG_CATEGORIES = [
  {
    id: 'detectie',
    label: 'Detecția apei subterane',
    intro: 'Cum funcționează detecția geoelectrică, ce poate arăta și cum recunoști un teren cu apă.',
  },
  {
    id: 'planificare-foraj',
    label: 'Planificarea forajului',
    intro: 'Unde, când și cât de adânc forezi, ce autorizații îți trebuie și cum alegi firma.',
  },
  {
    id: 'costuri',
    label: 'Costuri și finanțare',
    intro: 'Cât costă detecția, forajul și sistemul complet de apă, plus finanțări disponibile.',
  },
  {
    id: 'calitatea-apei',
    label: 'Calitatea apei',
    intro: 'Analize, mirosuri, culoare, fier, nitrați și soluții de tratare a apei de puț.',
  },
  {
    id: 'put-si-echipamente',
    label: 'Puțul și echipamentele',
    intro: 'Pompe, hidrofor, întreținere și probleme frecvente la un puț în funcțiune.',
  },
  {
    id: 'localitati',
    label: 'Pe localități',
    intro: 'Particularități geologice locale în orașele din zonele în care lucrăm.',
  },
] as const;

export type BlogCategoryId = (typeof BLOG_CATEGORIES)[number]['id'];

export const BLOG_CATEGORY_IDS = BLOG_CATEGORIES.map((c) => c.id) as [BlogCategoryId, ...BlogCategoryId[]];

export function blogCategory(id: BlogCategoryId) {
  return BLOG_CATEGORIES.find((c) => c.id === id)!;
}
