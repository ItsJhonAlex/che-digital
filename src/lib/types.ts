export interface ResearchPaper {
  id: string;
  title: string;
  authors: string[];
  abstract: string;
  category: string;
  link: string;
}

export interface DigitalLibraryItem {
  id: string;
  title: string;
  author: string;
  description: string;
  type: 'book' | 'article' | 'journal';
  link: string;
}

export interface VideoItem {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  imageHint: string;
  videoUrl: string;
}

export interface AcademicActivity {
  id: string;
  title: string;
  date: string;
  description: string;
  type: 'Conferencia' | 'Seminario' | 'Evento';
}

export interface TimelineEvent {
  id: string;
  date: string;
  title: string;
  description: string;
  imageUrl: string;
  imageHint: string;
  detailedContent?: string;
}

export interface AcademicLink {
  id: string;
  name: string;
  description: string;
  url: string;
}
