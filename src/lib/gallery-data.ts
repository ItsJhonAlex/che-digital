export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  album: string;
}

export interface Album {
  id: string;
  name: string;
  description: string;
  coverImage: string;
}

// Generar array de imágenes desde 001 hasta 037
const generateGalleryImages = (): GalleryImage[] => {
  const images: GalleryImage[] = [];
  
  // Imágenes 1-10: Momentos Históricos
  for (let i = 1; i <= 10; i++) {
    images.push({
      id: `gallery-${i.toString().padStart(3, '0')}`,
      src: `/galeria/che.catedra.galeria.${i.toString().padStart(3, '0')}.jpg`,
      alt: `Fotografía histórica del Che Guevara ${i}`,
      album: 'historicos',
    });
  }
  
  // Imágenes 11-20: Revolución Cubana
  for (let i = 11; i <= 20; i++) {
    images.push({
      id: `gallery-${i.toString().padStart(3, '0')}`,
      src: `/galeria/che.catedra.galeria.${i.toString().padStart(3, '0')}.jpg`,
      alt: `Revolución Cubana - Imagen ${i}`,
      album: 'revolucion',
    });
  }
  
  // Imágenes 21-30: Actividades de la Cátedra
  for (let i = 21; i <= 30; i++) {
    images.push({
      id: `gallery-${i.toString().padStart(3, '0')}`,
      src: `/galeria/che.catedra.galeria.${i.toString().padStart(3, '0')}.jpg`,
      alt: `Actividades de la Cátedra ${i}`,
      album: 'catedra',
    });
  }
  
  // Imágenes 31-37: Legado y Cultura
  for (let i = 31; i <= 37; i++) {
    images.push({
      id: `gallery-${i.toString().padStart(3, '0')}`,
      src: `/galeria/che.catedra.galeria.${i.toString().padStart(3, '0')}.jpg`,
      alt: `Legado cultural ${i}`,
      album: 'legado',
    });
  }
  
  return images;
};

export const galleryImages = generateGalleryImages();

export const albums: Album[] = [
  {
    id: 'todos',
    name: 'Todas las Fotos',
    description: 'Colección completa de fotografías',
    coverImage: galleryImages[0].src,
  },
  {
    id: 'historicos',
    name: 'Momentos Históricos',
    description: 'Fotografías icónicas de la vida del Che Guevara',
    coverImage: galleryImages[0].src,
  },
  {
    id: 'revolucion',
    name: 'Revolución Cubana',
    description: 'Imágenes del proceso revolucionario en Cuba',
    coverImage: galleryImages[10].src,
  },
  {
    id: 'catedra',
    name: 'Actividades de la Cátedra',
    description: 'Eventos, conferencias y actividades académicas',
    coverImage: galleryImages[20].src,
  },
  {
    id: 'legado',
    name: 'Legado y Cultura',
    description: 'El impacto cultural del pensamiento guevarista',
    coverImage: galleryImages[30].src,
  },
];
