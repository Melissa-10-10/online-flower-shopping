export type CatalogItem = {
  id: string;
  name: string;
  priceRwf: number;
  description: string;
  imageUrl: string;
};

export const catalog: CatalogItem[] = [
  {
    id: 'rose-bouquet',
    name: 'Kigali Roses',
    priceRwf: 45000,
    description: '12 red roses, eucalyptus greens, hand-wrapped ribbon finish.',
    imageUrl: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'sunny-mix',
    name: 'Sunshine Mix',
    priceRwf: 32000,
    description: 'Sunflowers, daisies, and mums to brighten any day.',
    imageUrl: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'orchid-duo',
    name: 'Orchid Duo',
    priceRwf: 58000,
    description: 'Pair of potted orchids for elegant, lasting decor.',
    imageUrl: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'pastel-dream',
    name: 'Pastel Dream',
    priceRwf: 39000,
    description: 'Soft peonies, spray roses, and lilac accents.',
    imageUrl: 'https://images.unsplash.com/photo-1468327768560-75b778cbb551?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'tulip-burst',
    name: 'Tulip Burst',
    priceRwf: 35000,
    description: 'Vibrant mixed tulips in spring colors, perfect for celebrations.',
    imageUrl: 'https://images.unsplash.com/photo-1520763185298-1b434c919a48?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'lily-elegance',
    name: 'Lily Elegance',
    priceRwf: 42000,
    description: 'White lilies with baby breath, classic and timeless.',
    imageUrl: 'https://images.unsplash.com/photo-1606041008023-472dfb5e8f14?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'carnation-bundle',
    name: 'Carnation Bundle',
    priceRwf: 28000,
    description: 'Colorful carnations arranged in a cheerful mixed bouquet.',
    imageUrl: 'https://images.unsplash.com/photo-1606041008023-472dfb5e8f14?auto=format&fit=crop&w=600&q=80&sat=-20',
  },
  {
    id: 'lavender-field',
    name: 'Lavender Field',
    priceRwf: 36000,
    description: 'Fresh lavender stems with eucalyptus, calming and fragrant.',
    imageUrl: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=600&q=80',
  },
];



