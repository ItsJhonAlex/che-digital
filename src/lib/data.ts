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
    imageUrl: '/che.biografia.nacimiento.jpg',
    imageHint: 'childhood vintage',
    detailedContent: 'Ernesto Guevara de la Serna nació el 14 de junio de 1928 en Rosario, Argentina. Fue el primero de cinco hermanos en una familia de clase media con inclinaciones progresistas. Desde pequeño sufrió de asma, una condición que lo acompañaría toda su vida y que forjaría en él una voluntad férrea. Su infancia transcurrió entre Rosario y Alta Gracia, Córdoba, donde la familia se mudó buscando un clima favorable para su salud. Durante estos años desarrolló un profundo amor por la lectura, especialmente por la poesía y la filosofía, y comenzó a mostrar interés por los problemas sociales de su país.',
  },
  {
    id: 'te2',
    date: '1951-1952',
    title: 'El Viaje en Motocicleta',
    description: 'Junto a Alberto Granado, recorre Sudamérica, un viaje que transforma su visión del continente.',
    imageUrl: '/che.biografia.moto.jpg',
    imageHint: 'motorcycle journey',
    detailedContent: 'Entre 1951 y 1952, siendo estudiante de medicina, Ernesto Guevara emprendió junto a su amigo Alberto Granado un viaje por Sudamérica en una motocicleta Norton 500, apodada "La Poderosa". Recorrieron Argentina, Chile, Perú, Colombia y Venezuela. Este viaje transformó profundamente su visión del mundo: fue testigo de la pobreza extrema, las injusticias sociales, la explotación de los trabajadores en las minas y el sufrimiento de los pueblos indígenas. En su paso por el leprosario de San Pablo en Perú, su compromiso humanitario se hizo evidente. Este viaje, inmortalizado en sus "Diarios de Motocicleta", marcó el despertar de su conciencia social y política.',
  },
  {
    id: 'te3',
    date: '1955',
    title: 'Encuentro con Fidel Castro en México',
    description: 'Conoce a Fidel y se une al Movimiento 26 de Julio con el objetivo de liberar a Cuba.',
    imageUrl: '/che.biografia.mexico.jpg',
    imageHint: 'meeting handshake',
    detailedContent: 'En julio de 1955, en Ciudad de México, Ernesto Guevara conoció a Fidel Castro, quien estaba exiliado tras el ataque al Cuartel Moncada en Cuba. El encuentro fue decisivo: en una conversación que duró toda la noche, Fidel le expuso sus planes para derrocar la dictadura de Fulgencio Batista. El Che se unió inmediatamente al Movimiento 26 de Julio como médico de la expedición. Durante su estancia en México, se casó con Hilda Gadea y nació su primera hija, también llamada Hilda. Se entrenó militarmente junto a los demás revolucionarios bajo la tutela del general Alberto Bayo, preparándose para la expedición que zarparía en el Granma hacia Cuba en noviembre de 1956.',
  },
  {
    id: 'te4',
    date: '1959',
    title: 'Triunfo de la Revolución Cubana',
    description: 'Juega un papel clave en la victoria revolucionaria y asume roles importantes en el nuevo gobierno.',
    imageUrl: '/che.biografia.revolucion.jpg',
    imageHint: 'revolution history',
    detailedContent: 'El 1 de enero de 1959, tras dos años de guerra de guerrillas en la Sierra Maestra, la Revolución Cubana triunfó y Batista huye del país. El Che, quien había demostrado excepcionales dotes de liderazgo militar y había ascendido al grado de Comandante, fue una figura clave en esta victoria. Posteriormente asumió importantes responsabilidades en el gobierno revolucionario: fue presidente del Banco Nacional de Cuba, donde firmaba los billetes simplemente como "Che", y luego Ministro de Industria. Durante estos años impulsó la alfabetización masiva, la reforma agraria y la industrialización del país. También representó a Cuba en misiones internacionales y escribió importantes textos sobre teoría revolucionaria y economía socialista.',
  },
  {
    id: 'te5',
    date: '1967',
    title: 'Captura y asesinato en Bolivia',
    description: 'Es capturado y ejecutado en La Higuera, Bolivia, convirtiéndose en un símbolo mundial de la lucha revolucionaria.',
    imageUrl: '/che.biografia.bolivia.jpg',
    imageHint: 'mountains landscape',
    detailedContent: 'Fiel a su ideal internacionalista, en 1966 el Che llegó clandestinamente a Bolivia para iniciar un foco guerrillero que esperaba extenderse por toda América Latina. La campaña boliviana enfrentó numerosas dificultades: falta de apoyo campesino, divisiones en el Partido Comunista local, enfermedades y el acoso constante del ejército boliviano asesorado por la CIA. El 8 de octubre de 1967, herido y con su arma inservible, fue capturado en la Quebrada del Yuro. Al día siguiente, el 9 de octubre, fue ejecutado en la escuela de La Higuera por órdenes del gobierno boliviano. Tenía 39 años. Su muerte lo convirtió en un ícono mundial de la lucha por la justicia social y su imagen se transformó en un símbolo de rebeldía y resistencia que trasciende ideologías.',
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
