export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  flavors: string[];
  category: string;
  badge?: string;
}

export const products: Product[] = [
  {
    id: '1',
    name: 'Brigadeiro Gourmet',
    description: 'O clássico brasileiro reinventado com chocolate belga premium e coberturas especiais.',
    price: 5.90,
    image: '/images/brigadeiro.jpg',
    flavors: ['Chocolate', 'Meio Amargo', 'Branco', 'Nutella', 'Limão', 'Morango'],
    category: 'Brigadeiros',
    badge: 'Mais Vendido',
  },
  {
    id: '2',
    name: 'Beijinho de Coco',
    description: 'Docinho cremoso de coco com toque especial de leite condensado e baunilha.',
    price: 5.50,
    image: '/images/beijinho.jpg',
    flavors: ['Coco Tradicional', 'Coco com Abacaxi', 'Coco Queimado', 'Coco com Maracujá'],
    category: 'Docinho',
  },
  {
    id: '3',
    name: 'Trufa Artesanal',
    description: 'Trufas feitas à mão com recheio cremoso e cobertura de chocolate nobre.',
    price: 8.90,
    image: '/images/trufa.jpg',
    flavors: ['Chocolate ao Leite', 'Chocolate Branco', 'Menta', 'Caramelo', 'Pistache', 'Framboesa'],
    category: 'Trufas',
    badge: 'Novidade',
  },
  {
    id: '4',
    name: 'Doce de Leite',
    description: 'Doce de leite artesanal feito com leite de fazenda, de textura perfeita.',
    price: 6.50,
    image: '/images/doceleite.jpg',
    flavors: ['Tradicional', 'Com Nozes', 'Com Amendoim', 'Com Chocolate'],
    category: 'Doce de Leite',
  },
  {
    id: '5',
    name: 'Camafeu de Nozes',
    description: 'Tradicional docinho de nozes com cobertura fondant, uma receita clássica brasileira.',
    price: 7.90,
    image: '/images/camafeu.jpg',
    flavors: ['Noz Tradicional', 'Noz com Canela', 'Noz com Cacau'],
    category: 'Especiais',
    badge: 'Exclusivo',
  },
  {
    id: '6',
    name: 'Caixa Especial Mista',
    description: 'Seleção especial com os nossos melhores docinhos, perfeita para presentear.',
    price: 45.00,
    image: '/images/brigadeiro.jpg',
    flavors: ['Mista Clássica', 'Mista Premium', 'Mista Tropical'],
    category: 'Caixas',
    badge: 'Presente',
  },
];

export const categories = ['Todos', 'Brigadeiros', 'Docinho', 'Trufas', 'Doce de Leite', 'Especiais', 'Caixas'];
