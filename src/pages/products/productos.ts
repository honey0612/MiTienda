// Modelo de producto
export interface Producto {
  id: number;
  nombre: string;
  descripcion: string;
  precio: number;
  imagen: string;
}

// Lista de productos (zapatillas)
export const PRODUCTOS: Producto[] = [
  {
    id: 1,
    nombre: 'Nike Air Max',
    descripcion: 'Zapatillas deportivas cómodas y modernas.',
    precio: 120,
  imagen: 'https://www.nike.com.pe/on/demandware.static/-/Sites-catalog-equinox/default/dw3e3ee054/images/hi-res/196149526386_1_20250108-mrtPeru.jpg',
  },
  {
    id: 2,
    nombre: 'Adidas Ultraboost',
    descripcion: 'Ideales para correr y uso diario.',
    precio: 140,
  imagen: 'https://assets.adidas.com/images/w_600,f_auto,q_auto/d2a64cf9cd824e5d9fcc950b5eb0b2c8_9366/Zapatillas_Ultraboost_5_Azul_ID8817_HM1.jpg',
  },
  {
    id: 3,
    nombre: 'Puma RS-X',
    descripcion: 'Estilo retro y gran comodidad.',
    precio: 110,
  imagen: 'https://cdn-images.farfetch-contents.com/14/14/72/70/14147270_18767491_1000.jpg',
  },
  {
    id: 4,
    nombre: 'New Balance 574',
    descripcion: 'Clásicas y versátiles para cualquier ocasión.',
    precio: 100,
  imagen: 'https://thn.pe/cdn/shop/files/U574MGH_1.jpg?v=1719951650',
  },
  {
    id: 5,
    nombre: 'Vans Old Skool',
    descripcion: 'Perfectas para un look casual y urbano.',
    precio: 90,
  imagen: 'https://asset.snipes.com/images/f_auto,q_100,d_fallback-sni.png/b_rgb:f8f8f8,c_pad,w_735,h_735/dpr_1.0/02471934_3/vans-old-skool-negro-47282-3',
  },
];
