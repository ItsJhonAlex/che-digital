export interface Book {
  id: string;
  title: string;
  author: string;
  description: string;
  type: 'book' | 'article' | 'journal' | 'document';
  pdfUrl: string;
  coverImage?: string;
  year?: string;
  pages?: string;
  category: string;
}

export const books: Book[] = [
  {
    id: 'book-1',
    title: 'Diarios de Motocicleta',
    author: 'Ernesto Che Guevara',
    description: 'Relato autobiográfico del viaje que realizó Ernesto Guevara junto a Alberto Granado por Sudamérica en 1952. Este viaje transformó su visión del mundo y despertó su conciencia social sobre las injusticias del continente.',
    type: 'book',
    pdfUrl: '/libros/Che-Guevara-Diarios_de_motocicleta.pdf',
    year: '1952',
    pages: 'Variable',
    category: 'Autobiografía',
  },
  {
    id: 'book-2',
    title: 'Diario del Che en Bolivia',
    author: 'Ernesto Che Guevara',
    description: 'Registro día a día de la campaña guerrillera en Bolivia desde noviembre de 1966 hasta octubre de 1967. Un documento histórico invaluable que narra los últimos meses de vida del Che y su lucha revolucionaria en territorio boliviano.',
    type: 'document',
    pdfUrl: '/libros/Diario_del_CHE_en_Bolivia.pdf',
    year: '1967',
    pages: 'Variable',
    category: 'Histórico',
  },
  {
    id: 'book-3',
    title: 'El Socialismo y el Hombre en Cuba',
    author: 'Ernesto Che Guevara',
    description: 'Carta dirigida a Carlos Quijano, director del semanario uruguayo Marcha, en la que el Che expone sus reflexiones sobre el socialismo, el papel del individuo en la construcción de una nueva sociedad y la formación del hombre nuevo.',
    type: 'article',
    pdfUrl: '/libros/El_Socialismo_y_El_Hombre_en_Cuba.pdf',
    year: '1965',
    pages: 'Variable',
    category: 'Teoría Política',
  },
];
