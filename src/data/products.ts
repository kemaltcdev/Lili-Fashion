export interface Product {
  id: number;
  name: string;
  price: string;
  priceValue: number;
  category: string;
  categorySlug: string;
  gradient: string;
  image: string;
  images: string[];
  description: string;
  sizes: string[];
  material: string;
  care: string;
  shipping: string;
  inStock: boolean;
  isNew?: boolean;
}

export const categories = [
  { name: 'Jakne', slug: 'jakne' },
  { name: 'Bunde', slug: 'bunde' },
  { name: 'Kaputi', slug: 'kaputi' },
  { name: 'Kožne Jakne', slug: 'kozne-jakne' },
  { name: 'Prirodno Krzno', slug: 'prirodno-krzno' },
];

const SHIPPING_INFO =
  'Besplatna dostava za narudžbe iznad 500 KM. Standardna dostava 2–4 radna dana. Express dostava dostupna. Besplatni povrat unutar 30 dana.';

export const products: Product[] = [
  // ── KAPUTI ──────────────────────────────────────────────────────────────────
  {
    id: 1,
    name: 'Kašmir Ogrtač',
    price: '2.450 KM',
    priceValue: 2450,
    category: 'Kaputi',
    categorySlug: 'kaputi',
    gradient: 'from-stone-200 to-stone-300',
    image: 'https://images.unsplash.com/photo-1548624313-0396c75e4b1a?w=800&q=80&auto=format&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1548624313-0396c75e4b1a?w=800&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=800&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1520975916090-3105956dac38?w=800&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=800&q=80&auto=format&fit=crop',
    ],
    description:
      'Raskošan ogrtač izrađen od čistog škotskog kašmira. Klasičan krojem koji naglašava žensku figuru, sa elegantnim detaljem remena i dubokim džepovima.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    material: '100% škotski kašmir. Podstava: 100% svila.',
    care: 'Suho čišćenje preporučeno. Ručno pranje na 30°C.',
    shipping: SHIPPING_INFO,
    inStock: true,
    isNew: false,
  },
  {
    id: 2,
    name: 'Srebrna Lisica Bunda',
    price: '5.900 KM',
    priceValue: 5900,
    category: 'Bunde',
    categorySlug: 'bunde',
    gradient: 'from-stone-100 to-stone-200',
    image: 'https://images.unsplash.com/photo-1520975916090-3105956dac38?w=800&q=80&auto=format&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1520975916090-3105956dac38?w=800&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1548624313-0396c75e4b1a?w=800&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=800&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=800&q=80&auto=format&fit=crop',
    ],
    description:
      'Luksuzna bunda od srebrnaste lisice, ručno izrađena u ateljeima Milana. Dugi krojem, svilena crna podstava i kristalni dugmad čine ovaj komad remek-djelom.',
    sizes: ['XS', 'S', 'M', 'L'],
    material: 'Srebrnasta lisica, etički uzgojena. Podstava: 100% svila.',
    care: 'Isključivo profesionalno čišćenje krzna. Čuvati na hladnom i tamnom mjestu.',
    shipping: SHIPPING_INFO,
    inStock: true,
    isNew: true,
  },

  // ── KAPUTI (nastavak) ────────────────────────────────────────────────────────
  {
    id: 3,
    name: 'Elegantni Kaput od Svile',
    price: '1.890 KM',
    priceValue: 1890,
    category: 'Kaputi',
    categorySlug: 'kaputi',
    gradient: 'from-amber-50 to-stone-200',
    image: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=800&q=80&auto=format&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=800&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=800&q=80&auto=format&fit=crop',
    ],
    description:
      'Bezvremenski elegantna večernja haljina od najfinijeg kineskog svile. Jednostavan krojem koji govori sam za sebe — nježan pad tkanine i suptilni dekolte za posebne prilike.',
    sizes: ['XS', 'S', 'M', 'L'],
    material: '100% kineska svila.',
    care: 'Isključivo suho čišćenje. Ne namakati.',
    shipping: SHIPPING_INFO,
    inStock: true,
    isNew: false,
  },
  {
    id: 4,
    name: 'Kaput od Tvida',
    price: '1.250 KM',
    priceValue: 1250,
    category: 'Kaputi',
    categorySlug: 'kaputi',
    gradient: 'from-amber-100 to-stone-300',
    image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&q=80&auto=format&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=800&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1598554747436-c9293d6a588f?w=800&q=80&auto=format&fit=crop',
    ],
    description:
      'Sofisticirana midi haljina od škotskog tvida u toplim bež tonovima. Dugmad od prirodnog roga, strukturiran kroj i džepovi čine je savršenom za poslovne prilike.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    material: '80% vuna, 20% poliamid — škotski tvid.',
    care: 'Suho čišćenje preporučeno. Peglati kroz tkaninu.',
    shipping: SHIPPING_INFO,
    inStock: true,
    isNew: true,
  },

  // ── KOŽNE JAKNE ─────────────────────────────────────────────────────────────
  {
    id: 5,
    name: 'Kožna Moto Jakna',
    price: '3.200 KM',
    priceValue: 3200,
    category: 'Kožne Jakne',
    categorySlug: 'kozne-jakne',
    gradient: 'from-stone-300 to-amber-100/40',
    image: 'https://images.unsplash.com/photo-1521223890158-f9f7c3d5d504?w=800&q=80&auto=format&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1521223890158-f9f7c3d5d504?w=800&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=800&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1548624313-0396c75e4b1a?w=800&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800&q=80&auto=format&fit=crop',
    ],
    description:
      'Majstorski izrađena od talijanske nappa kože. Precizni šavovi, YKK zlatni rajsferšlus i svilena podstava čine je jednako luksuznom iznutra kao i izvana.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    material: '100% talijanska nappa koža. Podstava: 100% svila.',
    care: 'Koristiti specijalizovani krem za kožu. Profesionalno čišćenje preporučeno.',
    shipping: SHIPPING_INFO,
    inStock: true,
    isNew: false,
  },
  {
    id: 6,
    name: 'Jakna od Bouclé Tkanine',
    price: '1.680 KM',
    priceValue: 1680,
    category: 'Jakne',
    categorySlug: 'jakne',
    gradient: 'from-stone-200 to-stone-300',
    image: 'https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=800&q=80&auto=format&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=800&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1521223890158-f9f7c3d5d504?w=800&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=800&q=80&auto=format&fit=crop',
    ],
    description:
      'Klasičan sako od premium bouclé tkanine inspirisan pariskom elegancijom. Strukturiran krojem, zlatni gumbi i svilena podstava — ikona modernog garderobe.',
    sizes: ['XS', 'S', 'M', 'L'],
    material: '70% vuna, 20% poliamid, 10% svila — bouclé.',
    care: 'Suho čišćenje preporučeno.',
    shipping: SHIPPING_INFO,
    inStock: true,
    isNew: true,
  },

  // ── JAKNE (nastavak) ────────────────────────────────────────────────────────
  {
    id: 7,
    name: 'Vunena Jakna Tailored',
    price: '980 KM',
    priceValue: 980,
    category: 'Jakne',
    categorySlug: 'jakne',
    gradient: 'from-stone-100 to-stone-200',
    image: 'https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=800&q=80&auto=format&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=800&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1598554747436-c9293d6a588f?w=800&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=800&q=80&auto=format&fit=crop',
    ],
    description:
      'Savršeno skrojene od fine britanske vune. Preciznim krojem koji naglašava silhuetu — svestran komad koji se nosi od jutra do večeri.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    material: '95% britanska vuna, 5% kašmir. Podstava: 100% cupro.',
    care: 'Suho čišćenje preporučeno. Sušiti na ravnoj površini.',
    shipping: SHIPPING_INFO,
    inStock: true,
    isNew: false,
  },
  {
    id: 8,
    name: 'Bunda Dugog Kroja',
    price: '1.120 KM',
    priceValue: 1120,
    category: 'Bunde',
    categorySlug: 'bunde',
    gradient: 'from-amber-50 to-stone-100',
    image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800&q=80&auto=format&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=800&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=800&q=80&auto=format&fit=crop',
    ],
    description:
      'Lagane palazzo hlače od krep svile u toploj bež nijansi. Širok krojem koji se elegantno kliže, visoki struk i bočni džepovi za kombinovanje u sve prilike.',
    sizes: ['XS', 'S', 'M', 'L'],
    material: '100% krep svila.',
    care: 'Isključivo suho čišćenje ili pažljivo ručno pranje.',
    shipping: SHIPPING_INFO,
    inStock: false,
    isNew: true,
  },

  // ── KOŽNE JAKNE (nastavak) ───────────────────────────────────────────────────
  {
    id: 9,
    name: 'Kožna Jakna Oversize',
    price: '750 KM',
    priceValue: 750,
    category: 'Kožne Jakne',
    categorySlug: 'kozne-jakne',
    gradient: 'from-stone-100 to-amber-50',
    image: 'https://images.unsplash.com/photo-1598554747436-c9293d6a588f?w=800&q=80&auto=format&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1598554747436-c9293d6a588f?w=800&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=800&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=800&q=80&auto=format&fit=crop',
    ],
    description:
      'Relaksirana svilena košulja oversize kroja u off-white tonu. Dugački rukavi, dvostruka prednja zakopčavanja i svileni gumbi — savršena za dan i večer.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    material: '100% tanka svila.',
    care: 'Ručno pranje na 30°C ili suho čišćenje.',
    shipping: SHIPPING_INFO,
    inStock: true,
    isNew: false,
  },
  {
    id: 10,
    name: 'Kožna Biker Jakna',
    price: '590 KM',
    priceValue: 590,
    category: 'Kožne Jakne',
    categorySlug: 'kozne-jakne',
    gradient: 'from-amber-50 to-stone-200',
    image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800&q=80&auto=format&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1598554747436-c9293d6a588f?w=800&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=800&q=80&auto=format&fit=crop',
    ],
    description:
      'Romanticna košulja od bijelog organskog pamuka sa suptilnim volanima duž prsnog dijela. Delikatan krojem koji spaja eleganciju sa feminilnošću.',
    sizes: ['XS', 'S', 'M', 'L'],
    material: '100% organski pamuk.',
    care: 'Mašinsko pranje na 30°C. Peglati dok je vlažna.',
    shipping: SHIPPING_INFO,
    inStock: true,
    isNew: true,
  },

  // ── PRIRODNO KRZNO ───────────────────────────────────────────────────────────
  {
    id: 11,
    name: 'Kaput sa Postavom od Krzna',
    price: '890 KM',
    priceValue: 890,
    category: 'Prirodno Krzno',
    categorySlug: 'prirodno-krzno',
    gradient: 'from-stone-200 via-amber-50 to-stone-300',
    image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=800&q=80&auto=format&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=800&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1548624313-0396c75e4b1a?w=800&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1598554747436-c9293d6a588f?w=800&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1521223890158-f9f7c3d5d504?w=800&q=80&auto=format&fit=crop',
    ],
    description:
      'Mekani kašmir džemper s dubokim V-izrezom u toplim karamela tonovima. Lagana i topla — idealna za svakodnevni stil koji ne žrtvuje komfor.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    material: '100% mongolski kašmir, 2-ply.',
    care: 'Ručno pranje na hladnom. Sušiti ravno na ručniku.',
    shipping: SHIPPING_INFO,
    inStock: true,
    isNew: false,
  },
  {
    id: 12,
    name: 'Bunda od Norveškog Krzna',
    price: '1.050 KM',
    priceValue: 1050,
    category: 'Prirodno Krzno',
    categorySlug: 'prirodno-krzno',
    gradient: 'from-stone-300 to-amber-100',
    image: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=800&q=80&auto=format&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=800&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=800&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1548624313-0396c75e4b1a?w=800&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1520975916090-3105956dac38?w=800&q=80&auto=format&fit=crop',
    ],
    description:
      'Raskošan oversize kardigan od miješanog kašmira i merino vune. Krupno pletenje, dugi krojem i duboki džepovi — omiljeni komad hladnih dana.',
    sizes: ['XS/S', 'M/L', 'XL'],
    material: '60% merino vuna, 40% kašmir.',
    care: 'Ručno pranje na hladnom. Ne sušiti u sušilici.',
    shipping: SHIPPING_INFO,
    inStock: true,
    isNew: true,
  },
];
