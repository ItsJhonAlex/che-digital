import type { ResearchPaper, DigitalLibraryItem, VideoItem, AcademicActivity, TimelineEvent, AcademicLink } from './types';
import { PlaceHolderImages } from './placeholder-images';

export const researchPapers: ResearchPaper[] = [
  {
    id: 'rp1',
    title: 'El pensamiento económico del Che Guevara',
    authors: ['Dr. Juan Pérez'],
    abstract: 'Un análisis profundo de las ideas económicas de Ernesto Guevara y su aplicación en Cuba.',
    category: 'Economía',
    link: '#',
  },
  {
    id: 'rp2',
    title: 'La faceta pedagógica de un revolucionario',
    authors: ['Dra. Ana López'],
    abstract: 'Exploración del Che como educador y su impacto en las campañas de alfabetización.',
    category: 'Educación',
    link: '#',
  },
  {
    id: 'rp3',
    title: 'Guevara y el foquismo: Estrategia guerrillera',
    authors: ['Dr. Carlos Ramirez'],
    abstract: 'Estudio de la teoría del "foco" guerrillero y su influencia en América Latina.',
    category: 'Estrategia Militar',
    link: '#',
  },
];

export const digitalLibraryItems: DigitalLibraryItem[] = [
  {
    id: 'dl1',
    title: 'Diarios de motocicleta',
    author: 'Ernesto Guevara',
    description: 'Notas de viaje de un joven Ernesto Guevara a través de Sudamérica.',
    type: 'book',
    link: '#',
  },
  {
    id: 'dl2',
    title: 'El Socialismo y el Hombre en Cuba',
    author: 'Ernesto Guevara',
    description: 'Carta escrita por el Che donde expone sus reflexiones sobre el socialismo.',
    type: 'article',
    link: '#',
  },
  {
    id: 'dl3',
    title: 'Revista Tricontinental',
    author: 'OSPAAAL',
    description: 'Publicación histórica con escritos y análisis sobre luchas de liberación.',
    type: 'journal',
    link: '#',
  },
];

export const videoItems: VideoItem[] = [
  {
    id: 'v1',
    title: 'Discurso en la ONU (1964)',
    description: 'Registro histórico del discurso de Ernesto Guevara ante la Asamblea General de las Naciones Unidas.',
    imageUrl: PlaceHolderImages.find(img => img.id === 'video-1')?.imageUrl ?? '',
    imageHint: PlaceHolderImages.find(img => img.id === 'video-1')?.imageHint ?? '',
    videoUrl: '#',
  },
  {
    id: 'v2',
    title: 'Conferencia sobre el Che: Legado y Vigencia',
    description: 'Análisis académico sobre la influencia del pensamiento guevarista en la actualidad.',
    imageUrl: PlaceHolderImages.find(img => img.id === 'video-2')?.imageUrl ?? '',
    imageHint: PlaceHolderImages.find(img => img.id === 'video-2')?.imageHint ?? '',
    videoUrl: '#',
  },
  {
    id: 'v3',
    title: 'Entrevista a compañeros de lucha',
    description: 'Documental con testimonios de personas que compartieron momentos clave con el Che.',
    imageUrl: PlaceHolderImages.find(img => img.id === 'video-3')?.imageUrl ?? '',
    imageHint: PlaceHolderImages.find(img => img.id === 'video-3')?.imageHint ?? '',
    videoUrl: '#',
  },
];

export const academicActivities: AcademicActivity[] = [
  {
    id: 'act1',
    title: 'Conferencia: El internacionalismo en el Siglo XXI',
    date: '2024-10-15',
    description: 'Análisis de la vigencia del internacionalismo guevarista en el contexto global actual.',
    type: 'Conferencia',
  },
  {
    id: 'act2',
    title: 'Seminario de Lectura: "Guerra de Guerrillas"',
    date: '2024-11-05',
    description: 'Ciclo de encuentros para discutir y analizar en profundidad el manual táctico escrito por el Che.',
    type: 'Seminario',
  },
  {
    id: 'act3',
    title: 'Aniversario de la Cátedra',
    date: '2024-12-01',
    description: 'Evento conmemorativo con ponencias de investigadores y presentación de nuevos trabajos.',
    type: 'Evento',
  },
];

export const timelineEvents: TimelineEvent[] = [
  {
    id: 'te1',
    date: '1928',
    title: 'Nacimiento en Rosario, Argentina',
    description: 'Ernesto Guevara de la Serna nace el 14 de junio en el seno de una familia de clase media.',
    imageUrl: PlaceHolderImages.find(img => img.id === 'biography-1')?.imageUrl ?? '',
    imageHint: PlaceHolderImages.find(img => img.id === 'biography-1')?.imageHint ?? '',
  },
  {
    id: 'te2',
    date: '1951-1952',
    title: 'El Viaje en Motocicleta',
    description: 'Junto a Alberto Granado, recorre Sudamérica, un viaje que transforma su visión del continente.',
    imageUrl: PlaceHolderImages.find(img => img.id === 'biography-2')?.imageUrl ?? '',
    imageHint: PlaceHolderImages.find(img => img.id === 'biography-2')?.imageHint ?? '',
  },
  {
    id: 'te3',
    date: '1955',
    title: 'Encuentro con Fidel Castro en México',
    description: 'Conoce a Fidel y se une al Movimiento 26 de Julio con el objetivo de liberar a Cuba.',
    imageUrl: 'https://picsum.photos/seed/chebio4/300/200',
    imageHint: 'meeting handshake',
  },
  {
    id: 'te4',
    date: '1959',
    title: 'Triunfo de la Revolución Cubana',
    description: 'Juega un papel clave en la victoria revolucionaria y asume roles importantes en el nuevo gobierno.',
    imageUrl: PlaceHolderImages.find(img => img.id === 'biography-3')?.imageUrl ?? '',
    imageHint: PlaceHolderImages.find(img => img.id === 'biography-3')?.imageHint ?? '',
  },
  {
    id: 'te5',
    date: '1967',
    title: 'Captura y asesinato en Bolivia',
    description: 'Es capturado y ejecutado en La Higuera, Bolivia, convirtiéndose en un símbolo mundial de la lucha revolucionaria.',
    imageUrl: 'https://picsum.photos/seed/chebio5/300/200',
    imageHint: 'mountains landscape',
  },
];

export const academicLinks: AcademicLink[] = [
  {
    id: 'al1',
    name: 'Centro de Estudios Che Guevara (Cuba)',
    description: 'Institución cubana dedicada a la preservación y estudio del legado del Che.',
    url: '#',
  },
  {
    id: 'al2',
    name: 'CLACSO - Consejo Latinoamericano de Ciencias Sociales',
    description: 'Red de centros de investigación en ciencias sociales en América Latina y el Caribe.',
    url: '#',
  },
  {
    id: 'al3',
    name: 'Archivo Chile - Centro de Estudios Miguel Enríquez',
    description: 'Extenso archivo documental sobre movimientos sociales y políticos de Chile y América Latina.',
    url: '#',
  },
];
