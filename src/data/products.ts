import mattressLayers from '@/assets/mattress-layers.jpg';

export interface Product {
  id: string;
  name: string;
  description: string;
  price: string;
  badge: string;
  image: string;
}

export const products: Product[] = [
  {
    id: '1',
    name: 'Confort Plus',
    description: 'Espuma D-33 com pillow top. Ideal para quem busca maciez.',
    price: 'R$ 1.299',
    badge: 'Mais Vendido',
    image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=400&q=80',
  },
  {
    id: '2',
    name: 'Ortopédico Premium',
    description: 'Molas ensacadas com viscoelástico. Suporte para a coluna.',
    price: 'R$ 2.499',
    badge: 'Premium',
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&q=80',
  },
  {
    id: '3',
    name: 'Natural Latex',
    description: 'Látex natural hipoalergênico. Ventilação e durabilidade.',
    price: 'R$ 3.899',
    badge: 'Sustentável',
    image: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=400&q=80',
  },
  {
    id: '4',
    name: 'Molas Ensacadas',
    description: 'Conforto individual térmico. Ideal para casais.',
    price: 'R$ 2.099',
    badge: 'Novo',
    image: mattressLayers.src,
  },
];
