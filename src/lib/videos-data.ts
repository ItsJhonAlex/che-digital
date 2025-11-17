export interface VideoData {
  id: string;
  title: string;
  description: string;
  videoUrl: string;
  thumbnail?: string;
  duration?: string;
  year?: string;
  category: string;
}

export const videos: VideoData[] = [
  {
    id: 'video-1',
    title: 'Discurso ante la Asamblea General de las Naciones Unidas',
    description: 'Histórico discurso de Ernesto Che Guevara ante la Asamblea General de la ONU en 1964. En esta intervención, el Che denuncia el imperialismo y defiende los principios de la revolución cubana ante la comunidad internacional.',
    videoUrl: '/videos/Discurso_de_Ernesto_Che_Guevara_ante_la_Asamblea_General_de_las_Naciones_Unidas_360p30.0fps_516.mp4',
    year: '1964',
    category: 'Histórico',
    duration: '~6 min',
  },
  {
    id: 'video-2',
    title: 'El Legado del Che',
    description: 'Documental que explora el impacto duradero del pensamiento y la acción revolucionaria de Ernesto Guevara. Analiza su influencia en los movimientos sociales contemporáneos y la vigencia de sus ideas en el siglo XXI.',
    videoUrl: '/videos/El_legado_del_Che_480p30.0fps_1022.mp4.mp4',
    category: 'Documental',
    duration: '~2 min',
  },
  {
    id: 'video-3',
    title: 'Entrevista Inédita al Comandante (1959)',
    description: 'Entrevista exclusiva realizada al Comandante Ernesto Che Guevara en septiembre de 1959, poco después del triunfo de la Revolución Cubana. Un testimonio invaluable donde el Che expresa su visión sobre el proceso revolucionario.',
    videoUrl: '/videos/Entrevista_inedita_al_comandante_Ernesto_Che_Guevara_en_septiembre_de_1959_480p25.0fps_1065.mp4.mp4',
    year: '1959',
    category: 'Entrevista',
    duration: '~2 min',
  },
];
