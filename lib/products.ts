export type Variant = { id: string; label: string; grams: number; price: number };

export type Product = {
  slug: string;
  name: string;
  origin: string;
  region: string;
  roast: 'Light' | 'Medium' | 'Medium-Dark' | 'Dark';
  notes: string[];
  price: number;
  image: string;
  bag: string;
  ink: string;
  tagline: string;
  description: string;
  altitude: string;
  process: string;
  variants: Variant[];
};

const sizes = (base: number): Variant[] => [
  { id: '250', label: '250 g', grams: 250, price: base },
  { id: '500', label: '500 g', grams: 500, price: Math.round(base * 1.82 * 100) / 100 },
  { id: '1kg', label: '1 kg', grams: 1000, price: Math.round(base * 3.4 * 100) / 100 },
];

export const products: Product[] = [
  {
    slug: 'ethiopia-yirgacheffe',
    name: 'Yirgacheffe',
    origin: 'Ethiopia',
    region: 'Kochere, Gedeo',
    roast: 'Light',
    notes: ['Jasmine', 'Bergamot', 'Peach'],
    price: 24,
    image: '/photos/p-ethiopia.jpg',
    bag: '#c9a15c',
    ink: '#3a2513',
    tagline: 'The one that tastes like tea and stone fruit.',
    description:
      'Washed at 2,050 m and dried slowly on raised beds, this lot opens with jasmine and bergamot before settling into white peach. Roasted light to keep the acidity bright and the finish clean.',
    altitude: '2,050 m',
    process: 'Washed',
    variants: sizes(24),
  },
  {
    slug: 'colombia-huila',
    name: 'Huila',
    origin: 'Colombia',
    region: 'Pitalito, Huila',
    roast: 'Medium',
    notes: ['Red apple', 'Panela', 'Cocoa'],
    price: 21,
    image: '/photos/p-colombia.jpg',
    bag: '#8d5b3f',
    ink: '#f6ece0',
    tagline: 'Sweet, round, and impossible to get wrong.',
    description:
      'A community lot from smallholders around Pitalito. Red apple and raw sugar up front, cocoa in the finish. Our most forgiving coffee on a home grinder, and the one we brew most mornings.',
    altitude: '1,750 m',
    process: 'Washed',
    variants: sizes(21),
  },
  {
    slug: 'kenya-nyeri',
    name: 'Nyeri AA',
    origin: 'Kenya',
    region: 'Nyeri County',
    roast: 'Medium',
    notes: ['Blackcurrant', 'Rhubarb', 'Cane sugar'],
    price: 26,
    image: '/photos/p-kenya.jpg',
    bag: '#7c2f2a',
    ink: '#f6ece0',
    tagline: 'Loud in the best way.',
    description:
      'Double-washed and graded AA. Blackcurrant and rhubarb with a cane-sugar sweetness that holds up in milk. Best as filter, excellent as a short espresso.',
    altitude: '1,900 m',
    process: 'Washed, double fermented',
    variants: sizes(26),
  },
  {
    slug: 'brazil-cerrado',
    name: 'Cerrado',
    origin: 'Brazil',
    region: 'Cerrado Mineiro',
    roast: 'Medium-Dark',
    notes: ['Hazelnut', 'Milk chocolate', 'Caramel'],
    price: 19,
    image: '/photos/p-brazil.jpg',
    bag: '#6d4a2f',
    ink: '#f6ece0',
    tagline: 'Built for espresso and cold brew.',
    description:
      'Naturally processed, dense and nutty. Hazelnut and milk chocolate with a caramel body that pours a thick crema. Our house espresso component and the base of the iced coffee in the hero.',
    altitude: '1,100 m',
    process: 'Natural',
    variants: sizes(19),
  },
  {
    slug: 'sumatra-mandheling',
    name: 'Mandheling',
    origin: 'Indonesia',
    region: 'Lake Toba, Sumatra',
    roast: 'Dark',
    notes: ['Cedar', 'Dark chocolate', 'Tobacco'],
    price: 22,
    image: '/photos/p-sumatra.jpg',
    bag: '#3f4a34',
    ink: '#f6ece0',
    tagline: 'Heavy, low, and quiet.',
    description:
      'Wet-hulled in the traditional Sumatran way. Cedar and dark chocolate, almost no acidity, a long tobacco finish. For the people who take their coffee black and serious.',
    altitude: '1,400 m',
    process: 'Wet-hulled',
    variants: sizes(22),
  },
  {
    slug: 'house-blend',
    name: 'House Blend',
    origin: 'Blend',
    region: 'Brazil, Colombia, Ethiopia',
    roast: 'Medium',
    notes: ['Toffee', 'Orange peel', 'Almond'],
    price: 18,
    image: '/photos/p-house.jpg',
    bag: '#2f2a26',
    ink: '#f6ece0',
    tagline: 'The everyday bag.',
    description:
      'Cerrado for body, Huila for sweetness, a touch of Yirgacheffe for lift. Toffee and orange peel, almond in the finish. Works in every brewer we own, which is the point.',
    altitude: '1,100 - 2,050 m',
    process: 'Blend',
    variants: sizes(18),
  },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);

export const money = (n: number) =>
  `$${n.toFixed(2).replace(/\.00$/, '')}`;
