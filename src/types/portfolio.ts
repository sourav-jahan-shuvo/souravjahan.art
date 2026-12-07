export interface QuickNavItem {
  id: string;
  label: string;
  num: string;
}

export interface ArtistAbout {
  lead: string;
  paragraphs: string[];
  quote: string;
}

export interface Artist {
  name: string;
  bengaliName: string;
  tagline: string;
  subtitle: string;
  about: ArtistAbout;
  heroImage: string;
  heroImageAlt: string;
  quickNav: QuickNavItem[];
}

export interface Portrait {
  id: string;
  title: string;
  file: string;
  alt: string;
}

export interface ArtistDetail {
  label: string;
  value: string;
}

export interface PhysicalAppearanceItem {
  label: string;
  value: string;
}

export interface Skills {
  actingAndVocal: string[];
  creativeAndTechnical: string[];
  otherSkills: string[];
}

export interface LeadershipItem {
  role: string;
  organization: string;
  badge: string;
}

export interface CastingProfile {
  headline: string;
  description: string;
  portraits: Portrait[];
  artistDetails: ArtistDetail[];
  physicalAppearance: PhysicalAppearanceItem[];
  skills: Skills;
  leadership: LeadershipItem[];
}

export interface Show {
  event: string;
  venue: string;
  year: string;
}

export interface Production {
  id: string;
  title: string;
  bengaliTitle: string;
  character: string;
  playwright: string;
  theatreGroup?: string;
  image: string;
  tagline: string;
  summary: string;
  fullDescription: string;
  shows: Show[];
  themes: string[];
}

export interface TheatreStat {
  label: string;
  value: string;
}

export interface TheatreExperience {
  eyebrow: string;
  title: string;
  subtitle: string;
  stats: TheatreStat[];
  productions: Production[];
}

export interface FilmCredit {
  role: string;
  name: string;
}

export interface FilmExperience {
  title: string;
  bengaliTitle: string;
  role: string;
  format: string;
  image: string;
  badge: string;
  synopsis: string;
  fullDescription: string;
  credits: FilmCredit[];
  takeaways: string[];
}

export interface Filmmaking {
  eyebrow: string;
  title: string;
  featured: FilmExperience;
}

export interface Workshop {
  title: string;
  facilitator: string;
  designation: string;
  group: string;
  description: string;
}

export interface WorkshopsAndTraining {
  eyebrow: string;
  title: string;
  image: string;
  intro: string;
  workshops: Workshop[];
}

export interface ProjectItem {
  id: string;
  title: string;
  bengaliTitle?: string;
  type: string;
  category: string;
  link: string;
  platform: string;
  videoId: string | null;
  description: string;
  year: string;
}

export interface FeaturedProjects {
  eyebrow: string;
  title: string;
  intro: string;
  categories: string[];
  initialDisplayLimit: number;
  items: ProjectItem[];
}

export interface Contact {
  heading: string;
  subheading: string;
  email: string;
  phone: string;
  phoneDisplay: string;
  whatsappLink: string;
  locations: string;
  note: string;
}

export interface PortfolioData {
  artist: Artist;
  castingProfile: CastingProfile;
  theatreExperience: TheatreExperience;
  filmmaking: Filmmaking;
  workshopsAndTraining: WorkshopsAndTraining;
  featuredProjects: FeaturedProjects;
  contact: Contact;
}
