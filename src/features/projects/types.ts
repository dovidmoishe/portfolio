export interface ProjectTechnology {
  name: string;
  icon: string;
}

export interface Project {
  slug: string;
  name: string;
  description: string;
  shortDescription?: string;
  fullDescription: string;
  year: string;
  type: string;
  client: string;
  technologies: ProjectTechnology[];
  link: string;
  linkLabel?: string;
  sourceUrl?: string;
  previewAlt?: string;
  previewImage: string;
  previewFit?: "cover" | "contain";
  logoSrc?: string;
  logoMark?: string;
  logoScale?: number;
  collection?: "selected" | "experiment";
  role?: string;
  numbers?: { value: string; label: string }[];
  highlights?: { title: string; body: string }[];
  screens?: string[];
}

export interface ProjectsViewModel {
  projects: Project[];
}
