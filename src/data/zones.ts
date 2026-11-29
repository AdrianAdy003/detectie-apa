// Paginile de zonă (/zone/<slug>/). Conținutul local stă în src/content/zone/<slug>.md;
// aici sunt doar datele structurale: numele județului și articolele de blog pe orașe.
export interface Zone {
  slug: string;
  name: string; // cum apare în SERVICE_AREAS și în navigare
  county: string; // forma folosită în titluri: "județul Cluj"
  cities: { name: string; slug: string }[];
}

export const ZONES: Zone[] = [
  {
    slug: 'cluj',
    name: 'Cluj',
    county: 'județul Cluj',
    cities: [
      { name: 'Turda', slug: 'detectie-apa-subterana-turda' },
      { name: 'Dej', slug: 'detectie-apa-subterana-dej' },
    ],
  },
  {
    slug: 'alba',
    name: 'Alba',
    county: 'județul Alba',
    cities: [
      { name: 'Alba Iulia', slug: 'detectie-apa-subterana-alba-iulia' },
      { name: 'Sebeș', slug: 'detectie-apa-subterana-sebes' },
    ],
  },
  {
    slug: 'mures',
    name: 'Mureș',
    county: 'județul Mureș',
    cities: [
      { name: 'Târgu Mureș', slug: 'detectie-apa-subterana-targu-mures' },
      { name: 'Reghin', slug: 'detectie-apa-subterana-reghin' },
    ],
  },
  {
    slug: 'sibiu',
    name: 'Sibiu',
    county: 'județul Sibiu',
    cities: [
      { name: 'Mediaș', slug: 'detectie-apa-subterana-medias' },
      { name: 'Avrig', slug: 'detectie-apa-subterana-avrig' },
    ],
  },
  {
    slug: 'bistrita-nasaud',
    name: 'Bistrița-Năsăud',
    county: 'județul Bistrița-Năsăud',
    cities: [
      { name: 'Bistrița', slug: 'detectie-apa-subterana-bistrita' },
      { name: 'Năsăud', slug: 'detectie-apa-subterana-nasaud' },
    ],
  },
];
