
export interface Project {
  id: number;
  title: string;
  description: string;
  imageUrl: string;
}

export enum Section {
  About = 'about',
  Projects = 'projects',
}
