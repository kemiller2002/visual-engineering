// Fixed content for the photography brief. Everything here is fictional.
const series = [
  { id: 'salt-roads', title: 'Salt Roads', years: '2014–2016', place: 'Skerravoe tidal flats', caption: 'Tidal causeways that exist for four hours a day, walked at the turn of the water.', span: [2014, 2016] },
  { id: 'the-long-dusk', title: 'The Long Dusk', years: '2017', place: 'Halvarsund', caption: 'One winter above the Arctic Circle, when the sun stays just below the ridge.', span: [2017, 2017] },
  { id: 'ferrymen', title: 'Ferrymen', years: '2018–2019', place: 'River Aurel', caption: 'The last three cable-ferry crews on the river, photographed in their final season.', span: [2018, 2019] },
  { id: 'burn-scar', title: 'Burn Scar', years: '2020', place: 'Tarrow pinewoods', caption: 'A pine forest twelve months after the fire, before the first green came back.', span: [2020, 2020] },
  { id: 'quiet-machinery', title: 'Quiet Machinery', years: '2021–2022', place: 'Stenmoor uplands', caption: 'Turbines, pylons and pumping stations seen from far enough away to go silent.', span: [2021, 2022] },
  { id: 'snow-fences', title: 'Snow Fences', years: '2023–2024', place: 'Hvitvidda plateau', caption: 'Drift fences on the high plateau, drawing lines the wind will later erase.', span: [2023, 2024] },
];

export const CONTENT = Object.freeze({
  brief: 'photography',
  title: 'Ilse Varkonen — Landscape and documentary photographs',
  lang: 'en',
  name: 'Ilse Varkonen',
  tagline: 'Landscape and documentary photographs from the northern edge',
  intro: 'Six series, made slowly, about weather, work and the places where both are running out.',
  nav: [
    { label: 'Series', anchor_id: 'series' },
    { label: 'Statement', anchor_id: 'statement' },
    { label: 'About', anchor_id: 'about' },
    { label: 'Enquire', anchor_id: 'enquire' },
  ],
  cta: { label: 'Start an enquiry', anchor_id: 'enquire' },
  headings: { series: 'Series', statement: 'Statement', about: 'About', enquire: 'Prints and commissions' },
  statement: [
    'I photograph places at the moment they are about to change, and the people who know them best.',
    'Most of my pictures take a season to make. I go back to the same ground in the same light until the view stops being scenery and starts being evidence: of weather, of labour, of what a landscape is asked to carry.',
    'I work on medium-format film and make every print myself. Nothing is added and nothing is taken away.',
  ],
  about: [
    'Ilse Varkonen was born in 1981 in a harbour town she describes as mostly horizon. She trained as a land surveyor before turning to photography in 2012, and still carries a level in her camera bag.',
    'Her work has been shown in regional museums and published in two books, Salt Roads and Ferrymen. She lives and prints in Skerravoe.',
  ],
  enquire: [
    'Every photograph is available as a signed pigment print in an edition of twelve. I also take a small number of editorial and landscape commissions each year.',
    'Tell me which picture or project you have in mind and I will reply within a week.',
  ],
  email: 'studio@varkonen.example.com',
  address: 'The Net Loft, 4 Harbour Road, Skerravoe',
  visits: 'Studio visits by appointment.',
  footer: '© 2026 Ilse Varkonen. All photographs remain the property of the artist.',
  items: series,
});

// content.json view: the parity contract checked against every variant.
export const contentJson = (c) => ({
  brief: c.brief,
  title: c.title,
  nav: c.nav,
  cta: c.cta,
  contact: { email: c.email, mailto: `mailto:${c.email}` },
  texts: [
    c.name, c.tagline, c.intro,
    ...c.nav.map((n) => n.label), c.cta.label,
    ...Object.values(c.headings),
    ...c.items.flatMap((s) => [s.title, s.years, s.place, s.caption]),
    ...c.statement, ...c.about, ...c.enquire,
    c.email, c.address, c.visits, c.footer,
  ].filter((t, i, all) => all.indexOf(t) === i),
  items: c.items.map(({ id, title, years, place, caption }) => ({ anchor_id: id, title, years, place, caption, image: `generative inline SVG "${id}" (generator/photos.mjs)` })),
  notes: 'Each text string must appear verbatim (DOM textContent, whitespace-normalised) in every variant. Each item is an element with id = anchor_id. The primary CTA is a link with data-cta="primary" to #enquire; the enquiry itself is the mailto link in #enquire.',
});
