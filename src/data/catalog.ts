export type CategoryId =
  | 'todos'
  | 'frutas'
  | 'verduras'
  | 'hortalizas'
  | 'tuberculos'
  | 'huevos'
  | 'carnes'
  | 'despensa';

export interface CategoryItem {
  id: CategoryId;
  es: string;
  en: string;
}

export interface ProductCardCategory {
  id: Exclude<CategoryId, 'todos'>;
  titleKey: 'cat_1_t' | 'cat_2_t' | 'cat_3_t' | 'cat_4_t' | 'cat_5_t' | 'cat_6_t' | 'cat_7_t';
  descKey: 'cat_1_d' | 'cat_2_d' | 'cat_3_d' | 'cat_4_d' | 'cat_5_d' | 'cat_6_d' | 'cat_7_d';
  img: string;
  altEs: string;
  altEn: string;
}

export interface ProductItem {
  id: string;
  cat: Exclude<CategoryId, 'todos'>;
  name: string;
  nameEn: string;
  unit: string;
  unitEn: string;
  price: number;
  img: string;
}

export interface BasketItem {
  id: string;
  titleKey: 'b1_t' | 'b2_t' | 'b3_t';
  descKey: 'b1_d' | 'b2_d' | 'b3_d';
  nameEs: string;
  nameEn: string;
  price: number;
  img: string;
  itemsEs: string[];
  itemsEn: string[];
}

export const STORE_IMAGES = {
  logo: 'https://lh3.googleusercontent.com/aida/ALJJyrAom4mvFanxxTDSWVHHCD0nQ-Iikb-rZ3Sk1aBZTOemfWnKpM3qkahsJc3Nl2W1WB4ltJgQyZic2CoUgFPJP9N4NMvOSdx2jQynuP9493tPcj1QPcYzWzHJn9w7rgP2Gfxu_8rY8tenim9Igq0NQNmhhecvsanvPTMnJeVGfp6t_uBSoI__7HOVigGafD5OdwDRC4uoT4Dz0GCrJrLcrIqBMtQrCkBEB_ZDj2czj6YWGTdbspdZhDy9TtM',
  heroWatermelon:
    'https://lh3.googleusercontent.com/aida/ALJJyrCuUZgqkr7-25_27b00rX51yQflIVJYSVpAwWSEivDRDkwageErqfBXL-qZT7Nh1qe_X3JQirQE1u4epbSEh5QLjpbMKsLSnBZ5Dc37BcMZbIZtsECHa4BZt7y9Jah112y-K8k-hWCn7h24tm2D_WnDrHBGd0LGa8UcuBlmlNKw53Cl_yh4lq09Bje-AB0aTeB5mMUwCZXuz7Q5jzRjJ9Yiu58VQ8pjk2QqBvsNdQhltQYG9Nk78vxgO1c',
  woodenDisplay:
    'https://lh3.googleusercontent.com/aida/ALJJyrB_YFqk9ZSMbxC_3GZFdoGsFwh2ZuDLFWgcr0lbZpe9yh6RaXdQAmmrXST1_62ndwIcfDuj_pCCYf4BRByUMd7iaR6e2xMuqUPz03Wz49ggeJBuZZgDpSkTxNKrCtUNZcLK0V60fsQUw_BiMFtWSdpNmb0_f_x9tbSvMq-ZdFLBXkmNBN30lgDW-zFaam0qaFLMy8jirhjiVinbP1uW1D264kieOtzp2GxXiW2bwjwxgFBC2GPV9f0uXTg',
  storefrontTruck:
    'https://lh3.googleusercontent.com/aida/ALJJyrALJZnwOxHdvw8EiVTUNkTxGXxx7_mEVKIcOwUapF33rcVFW6yL8GzOxJqaVYWOrPsXI0gw2-DVPGN7wCnDvZo9i8ZM2JRS4v1YbLik0An78alAYyYj7dl82thVg0yNXT6S7uyjmPp3NIgWWsi5lZ-IbeueVPY8-6BN2LCsESZB1FbvqY5DVpZzT1TK12vgwaB17KmpRv_b0PZi_7tYLPD2qTAFpw6a-28jvJK_rWo5qaOQVdf0yWRSqQ',
  tomatoes:
    'https://lh3.googleusercontent.com/aida/ALJJyrAvFzHRyuNO9JFwzOZ2rstJNOGyKPf27f9BtvkEJJOg0ZZVslitrOL_Y5mQWn4Qw_Pik94-T9e8e-spt1b-DJFs_nMMlFg4yw4gmB6odRHghczFh0roB_tFcMDBbRDMBrlq4GRVXnmG55S7OtPCgE4T0uBJvJleIJCLKPIzKs10ZbaEN3mOArifGDFm29ModnN_qk48Yco77_eXDLt2pPY50CVhAqTNUCEl8WzjXHfQ5YMCaj36RMSqdLl0vEM',
  potatoes:
    'https://lh3.googleusercontent.com/aida/ALJJyrCAA-VTCijH_rujnR7tRfhHBsvahZaaKSdZ-SCiZ9ivBVAZqOfq0zMqAB-5GzOy8xidt69fY7ZMeh870HdXc5rpX5P1FR3ms_3E3UA0zNP8Yx6TSNQv1ah07ZS0cDWzPGiW11xl23eSDuJoMA3_s13ah_UTQDbcpl2ayUgRHii5kWnNx80O4tNyw7KgEToVXni_8kJWdiW4uJN2SsccpLyDLJUrSA9pnWvgtJXHw4UfCYiWj8lKP_A',
  carrots:
    'https://lh3.googleusercontent.com/aida/ALJJyrC1G7Fh_Ck9gxDrkMuJ2J0GndiIWjwnTPLBWMZQEUdQ6MTrTn6TslWqUg-a-yf9t-FaDHZNh8WyvxzlnGjB36SOhrCzN1T7iV8pIf3WPiGEgfL-pGq9aqH0NTBJkuV9uIZbyOl4uv2i63LDi5n2Q5NcQlL3d3fqVp6WOhVIsALqp9kxcyusfQa8N5WSCB3XOXj699csG1TwZzJJHct5G-UhDIpLHm_jO7MSa55OVC0yVxSkM0k',
  greens:
    'https://lh3.googleusercontent.com/aida/ALJJyrB7fMNHwLvkZzgXak6i3FOTBQXQpsyloYuj9EEZggnZqSf9wLB6TJtnZJWYC74F3yCZ8C3hIxsm7WAVXXksDPuP0RkaGjIJRVwHKBSQJZuGeW7YAwnA8dFzvOeZI790zJ4XQ2PxtztV3OFwXwXAMCFjmT5Dx9oRAsj1MEKNA4BTj-1TAT8ppkEmniYi_BxnndNr_NVkC2OgqLAynjDZrwoyMFuaWLtDcRYaPcFP83TesMiRcXi9eA0w',
  bananas:
    'https://lh3.googleusercontent.com/aida/ALJJyrADkga5Meb9Be-Erfj6ySSx1DkZBA0tKycN0inkDkmtm657UJvgFQndGqVlcr_nM5mxAS1n1BqtQoVI8uGrqdaQuPeMOH__ii8z8FJHMaG89N2SY-2WomY3DY9XFD2-h5ZgnQVwgE-3aXX5ocqjsPrU0zRpvt-tEExB0-rGlvAa-CPdoQ98joQ4JEOXhBs0jgWqadmQORBH1Od--tVbkHGZbz9t3Z1tRhLRVIIFfLnGYfGcVcLX-O6KwpMyARY',
  papayaMango:
    'https://lh3.googleusercontent.com/aida/ALJJyrDuGRqW3NKqx3kCSwBv970HDpZZyJMyVBy2UPHrFCK8fJfVeCNxNRitnOMHnGLyF5_71q_ktCuk8e1hUAElt2OdOfjj8ct_YMW9ImHbp2BCuM0qxsn0TzEKuuhm1a8p2pxdcZrSJRGDz6nQ85KsMmJFvOgmCeZuD0rOX9Hg80K59VIQa3_ZqXOTQCrHPQcrtOB666V6VvJr7a-TxRoa65bk5Boiy6Twf-gzIro8YbYwMKMr335vowoAGU66',
  limesAvocado:
    'https://lh3.googleusercontent.com/aida/ALJJyrBEQBoUkZ2MXOmN58t_55NqCU86WNrsTpYCF3RB-rAlfy_UItanP5KBa9FqQv_4SyU5HKZbno4IXnMqzq9D3Ol0MhhHHQNRv7soi89f3vFt7FcwaEPsCnR8Lz66OsngGuqJUnBb5M8RIfPuRxbVjb9MFuUe9Nlr26TJLt80rXBubAwlmgYaAl9RxrOG15TJWEk5KmExDkFF8pjlGaPHkaq2S4MlDpIOr2u7UvxQTky28pLRIoMCWpXzpR8SHHE',
  eggs:
    'https://lh3.googleusercontent.com/aida/ALJJyrDkxq0l63KfsMRwd50BEjETjw57AAJmtMTPKQjw9X5U7oGOTwzK6wry6ApsZkClKT8BFK0hCIy_V1ZJAzd-p2H3mktVcPTI2zrpFBSxl1h3jau5BcWUkEehjgyfBrZg9ga2W7WcftosHBT9_HkpV8vT0QlXsAOqIi8TwXPZKbN0ODzL6QSZjgjj6OJo_vKQMwNjT8hlEusUgRazadRTl9-D6IX6Gii5OS4UzlFwgdbvn4YwYw',
  meats:
    'https://lh3.googleusercontent.com/aida/ALJJyrDFP8odeNSKzOtMt-AW5aK1VH0xa8lSsQRpXSni5BVyS8ZULsMVWqJbhBYHnTT-d4gSYJ9w293gT9ABy3PUjRo_X3kX1J8zQCwZM7Ht06Auu3fOtGT9xrnt5s_3xrooTGVhJkqcQlJ64Vtu8RxT6LujHYI2-EEMU6yo4Fn8B49wQ4SyVSIhlq5Nlvo-NyprkAI5NEzvxkeZotNwareySK20V2oZ-CUH177OITR_EXiqwETLkg',
  pantry:
    'https://lh3.googleusercontent.com/aida/ALJJyrC6_X9aiAvDO0Mh6vcTh0aWtrGmSQmgup4sKVKvtXs5hH5xbJgm5MrQjJyT4de_6AmbAX8PPMOI0IPmFp7hzmuLy6ks54VwqYbadQRhy9HzaddQp15ydw1mpPmKxsctLLf0abCQ4fvZs4enjsvZJsptE-8ZLri2kItB8U2RvKGLwyItNy9ZALa0YuRYcr4eoLeV3ajigX8ajVGlUtTUuhaYaU8Rhh6QREGn4EDYsW-q6N7VEaBacv6OlSM',
  basketChristmas:
    'https://lh3.googleusercontent.com/aida/ALJJyrDOQr5kdKPoT045jZbabCOW0P5Vzw-Fpe0hiYM1twOziuVKfhyQiTe5OE0scNGgWjNEFdSRayvfzmht05Xmoupd6u1_ux7MJP9j6xkGHwpQgJRnwH9MdrmpGexrYdUQlsSYX7z4DIgeU3bRBOdPFRPO0CWRdUEbelWxlBrXAzhlUHlgaZ6hJN_0RCvlokB320qQcFlzg6uMmH6cyWBg7tpUQt6taEFJCUxonlLaX4VxLNOLZOnKFWxz_Xw',
  basketExotic:
    'https://lh3.googleusercontent.com/aida/ALJJyrAzRed9VtgTRsjoeIraLDB7_O1t7eEMSRFwx5_iR0v724Tx-pk2frh2CVa5ZWjdgr4uKajrVkvGyD87suGhGDJUC1CuR0c4V3yGOXv8ky--7iNjAI8TW-PsTo1n1i0RrLXTBiiRxFqgLPS4bTscXSFuhlDr-0OOphn96L-6E9q1BBkM0YJwJ_zcxiYC6RtQfsSZU0po7Dm5CIYIeRyjuhnp8lTMZ1xItg4PdrAFp5QU0LzbV7fB9Q',
};

export const STORE_LINKS = {
  whatsappBase: 'https://wa.me/50684889444',
  whatsappCommunity:
    'https://wa.me/50684889444?text=Hola%2C%20quiero%20unirme%20al%20grupo%20de%20la%20Comunidad%20Alonso',
  whatsappCustomBasket:
    'https://wa.me/50684889444?text=Hola%2C%20quisiera%20personalizar%20una%20canasta',
  googleMaps: 'https://maps.app.goo.gl/7hAUaXSjd8NX1Ugz7?g_st=iw',
  instagram: 'https://www.instagram.com/frutasyverdurasalonso3',
};

export const CATEGORIES: CategoryItem[] = [
  { id: 'todos', es: 'Todos', en: 'All' },
  { id: 'frutas', es: 'Frutas', en: 'Fruits' },
  { id: 'verduras', es: 'Verduras', en: 'Vegetables' },
  { id: 'hortalizas', es: 'Hortalizas', en: 'Greens & Herbs' },
  { id: 'tuberculos', es: 'Tubérculos', en: 'Roots' },
  { id: 'huevos', es: 'Huevos', en: 'Eggs' },
  { id: 'carnes', es: 'Carnes', en: 'Meats' },
  { id: 'despensa', es: 'Despensa', en: 'Pantry' },
];

export const CATEGORY_CARDS: ProductCardCategory[] = [
  {
    id: 'frutas',
    titleKey: 'cat_1_t',
    descKey: 'cat_1_d',
    img: STORE_IMAGES.papayaMango,
    altEs: 'Frutas frescas',
    altEn: 'Fresh fruits',
  },
  {
    id: 'verduras',
    titleKey: 'cat_2_t',
    descKey: 'cat_2_d',
    img: STORE_IMAGES.tomatoes,
    altEs: 'Verduras frescas',
    altEn: 'Fresh vegetables',
  },
  {
    id: 'hortalizas',
    titleKey: 'cat_3_t',
    descKey: 'cat_3_d',
    img: STORE_IMAGES.greens,
    altEs: 'Hortalizas y hierbas',
    altEn: 'Greens and herbs',
  },
  {
    id: 'tuberculos',
    titleKey: 'cat_4_t',
    descKey: 'cat_4_d',
    img: STORE_IMAGES.potatoes,
    altEs: 'Tubérculos',
    altEn: 'Root vegetables',
  },
  {
    id: 'huevos',
    titleKey: 'cat_5_t',
    descKey: 'cat_5_d',
    img: STORE_IMAGES.eggs,
    altEs: 'Huevos frescos',
    altEn: 'Fresh farm eggs',
  },
  {
    id: 'carnes',
    titleKey: 'cat_6_t',
    descKey: 'cat_6_d',
    img: STORE_IMAGES.meats,
    altEs: 'Carnes San Martín',
    altEn: 'San Martín Meats',
  },
  {
    id: 'despensa',
    titleKey: 'cat_7_t',
    descKey: 'cat_7_d',
    img: STORE_IMAGES.pantry,
    altEs: 'Estante de despensa en Alonso Frutas y Verduras #3',
    altEn: 'Pantry shelf at Alonso Frutas y Verduras #3',
  },
];

export const BASKETS: BasketItem[] = [
  {
    id: 'basket-daily',
    titleKey: 'b1_t',
    descKey: 'b1_d',
    nameEs: 'Canasta de Todos los Días',
    nameEn: 'Everyday Costa Rican Basket',
    price: 12500,
    img: STORE_IMAGES.carrots,
    itemsEs: [
      'Tomate, cebolla, papa y zanahoria',
      'Chayote tierno y plátano maduro',
      'Banano, limón mesino y culantro',
    ],
    itemsEn: [
      'Tomatoes, onions, potatoes & carrots',
      'Tender chayote & ripe plantains',
      'Bananas, limes & fresh cilantro',
    ],
  },
  {
    id: 'basket-christmas',
    titleKey: 'b2_t',
    descKey: 'b2_d',
    nameEs: 'Canasta Navideña',
    nameEn: 'Guanacaste Christmas Basket',
    price: 18900,
    img: STORE_IMAGES.basketChristmas,
    itemsEs: [
      'Hojas de plátano y masa fresca',
      'Chile dulce, ajo, cebolla y culantro',
      'Papa, zanahoria y condimentos típicos',
    ],
    itemsEn: [
      'Plantain leaves & fresh corn masa',
      'Sweet pepper, garlic, onion & cilantro',
      'Potatoes, carrots & traditional spices',
    ],
  },
  {
    id: 'basket-exotic',
    titleKey: 'b3_t',
    descKey: 'b3_d',
    nameEs: 'Canasta Exótica',
    nameEn: 'Tropical Exotic Fruit Basket',
    price: 15500,
    img: STORE_IMAGES.basketExotic,
    itemsEs: [
      'Mamón chino, maracuyá y carambola',
      'Papaya dulce, mango y piña madura',
      'Selección tropical de temporada',
    ],
    itemsEn: [
      'Rambutan, passionfruit & starfruit',
      'Sweet papaya, mango & ripe pineapple',
      'Seasonal tropical selection',
    ],
  },
];

export const PRODUCTS: ProductItem[] = [
  { id: 'tomate', cat: 'verduras', name: 'Tomate maduro', nameEn: 'Ripe Tomatoes', unit: 'kg', unitEn: 'kg', price: 1250, img: STORE_IMAGES.tomatoes },
  { id: 'cebolla', cat: 'verduras', name: 'Cebolla blanca', nameEn: 'White Onions', unit: 'kg', unitEn: 'kg', price: 1100, img: STORE_IMAGES.woodenDisplay },
  { id: 'papa', cat: 'tuberculos', name: 'Papa blanca', nameEn: 'White Potatoes', unit: 'kg', unitEn: 'kg', price: 1300, img: STORE_IMAGES.potatoes },
  { id: 'zanahoria', cat: 'verduras', name: 'Zanahoria fresca', nameEn: 'Fresh Carrots', unit: 'kg', unitEn: 'kg', price: 950, img: STORE_IMAGES.carrots },
  { id: 'chayote', cat: 'verduras', name: 'Chayote tierno', nameEn: 'Tender Chayote', unit: 'unidad', unitEn: 'each', price: 450, img: STORE_IMAGES.greens },
  { id: 'platano', cat: 'verduras', name: 'Plátano maduro', nameEn: 'Ripe Plantain', unit: 'unidad', unitEn: 'each', price: 350, img: STORE_IMAGES.bananas },
  { id: 'banano', cat: 'frutas', name: 'Banano criollo', nameEn: 'Sweet Bananas', unit: 'kg', unitEn: 'kg', price: 850, img: STORE_IMAGES.bananas },
  { id: 'pina', cat: 'frutas', name: 'Piña dulce', nameEn: 'Sweet Pineapple', unit: 'unidad', unitEn: 'each', price: 1650, img: STORE_IMAGES.woodenDisplay },
  { id: 'sandia', cat: 'frutas', name: 'Sandía fresca', nameEn: 'Fresh Watermelon', unit: 'kg', unitEn: 'kg', price: 480, img: STORE_IMAGES.heroWatermelon },
  { id: 'papaya', cat: 'frutas', name: 'Papaya dulce', nameEn: 'Sweet Papaya', unit: 'unidad', unitEn: 'each', price: 1400, img: STORE_IMAGES.papayaMango },
  { id: 'mango', cat: 'frutas', name: 'Mango maduro', nameEn: 'Ripe Mango', unit: 'kg', unitEn: 'kg', price: 1200, img: STORE_IMAGES.papayaMango },
  { id: 'limon', cat: 'frutas', name: 'Limón mesino', nameEn: 'Fresh Limes', unit: 'kg', unitEn: 'kg', price: 1100, img: STORE_IMAGES.limesAvocado },
  { id: 'aguacate', cat: 'frutas', name: 'Aguacate', nameEn: 'Avocado', unit: 'unidad', unitEn: 'each', price: 1600, img: STORE_IMAGES.limesAvocado },
  { id: 'culantro', cat: 'hortalizas', name: 'Culantro y lechuga', nameEn: 'Cilantro & Lettuce', unit: 'paquete', unitEn: 'bunch', price: 650, img: STORE_IMAGES.greens },
  { id: 'huevos', cat: 'huevos', name: 'Huevos frescos de granja', nameEn: 'Fresh Farm Eggs', unit: 'docena', unitEn: 'dozen', price: 2400, img: STORE_IMAGES.eggs },
  { id: 'posta-res', cat: 'carnes', name: 'Posta de res San Martín', nameEn: 'San Martín Beef Cut (Vacuum-sealed)', unit: 'kg', unitEn: 'kg', price: 5800, img: STORE_IMAGES.meats },
  { id: 'chuleta-cerdo', cat: 'carnes', name: 'Chuleta de cerdo San Martín', nameEn: 'San Martín Pork Chop (Vacuum-sealed)', unit: 'kg', unitEn: 'kg', price: 4200, img: STORE_IMAGES.meats },
  { id: 'arroz', cat: 'despensa', name: 'Arroz blanco (1.8 kg)', nameEn: 'White Rice (1.8 kg)', unit: 'paquete', unitEn: 'pack', price: 1450, img: STORE_IMAGES.pantry },
  { id: 'frijoles', cat: 'despensa', name: 'Frijoles negros (900 g)', nameEn: 'Black Beans (900 g)', unit: 'paquete', unitEn: 'pack', price: 1350, img: STORE_IMAGES.pantry },
  { id: 'azucar', cat: 'despensa', name: 'Azúcar blanca (2 kg)', nameEn: 'White Sugar (2 kg)', unit: 'paquete', unitEn: 'pack', price: 1150, img: STORE_IMAGES.pantry },
  { id: 'aceite', cat: 'despensa', name: 'Aceite vegetal (1 L)', nameEn: 'Vegetable Oil (1 L)', unit: 'unidad', unitEn: 'bottle', price: 1850, img: STORE_IMAGES.pantry },
  { id: 'cafe', cat: 'despensa', name: 'Café molido nacional', nameEn: 'Costa Rican Ground Coffee', unit: 'paquete', unitEn: 'pack', price: 2650, img: STORE_IMAGES.pantry },
];

export function formatCRC(amount: number): string {
  return '₡' + Number(amount).toLocaleString('es-CR');
}
