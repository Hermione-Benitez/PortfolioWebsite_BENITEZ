export type WallObjectId =
  | 'vinyl'
  | 'headphones'
  | 'book-graphic-design'
  | 'book-pubmat'
  | 'book-illustrations'
  | 'book-other'
  | 'polaroid-commits'
  | 'polaroid-musa'
  | 'polaroid-bsit'
  | 'polaroid-other'
  | 'camera'
  | 'computer'
  | 'certificates'
  | 'artwork'
  | 'envelope'
  | 'plants';

export type NavSectionKey = 'home' | 'about' | 'skills' | 'projects' | 'contact';

export interface GalleryWorkItem {
  id: string;
  title: string;
  category: 'Book Cover' | 'Publication Material';
  clientOrOrg: string;
  tools: string;
  description: string;
  image: string;
}

export interface ExperienceRoleItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  badge: string;
  description?: string;
  image?: string;
}

export interface TechProjectItem {
  id: string;
  title: string;
  role: string;
  kicker: string;
  description: string;
  highlights: string[];
  url?: string;
  image?: string;
}

export interface WallObjectPosition {
  /** Desktop percentage coordinates within the gallery wall canvas */
  desktop: {
    left: string;
    top: string;
    bottom?: string;
    width: string;
    rotate?: number;
  };
  /** Tablet percentage coordinates */
  tablet: {
    left: string;
    top: string;
    bottom?: string;
    width: string;
    rotate?: number;
  };
  /** Mobile percentage coordinates */
  mobile: {
    left: string;
    top: string;
    bottom?: string;
    width: string;
    rotate?: number;
  };
}

export interface WallObjectConfig {
  id: WallObjectId;
  name: string;
  category: string;
  title: string;
  subtitle: string;
  description: string;
  navKey?: NavSectionKey;
  ariaLabel: string;
  position: WallObjectPosition;
  highlights?: { label: string; value: string }[];
  tags?: string[];
  galleryWorks?: GalleryWorkItem[];
  experiences?: ExperienceRoleItem[];
  techProjects?: TechProjectItem[];
  mediaReel?: {
    title: string;
    caption: string;
    videoSrc: string;
    posterSrc: string;
    tools: string[];
  };
  aboutFacts?: { label: string; value: string }[];
  contactInfo?: {
    email: string;
    phone: string;
    location: string;
    resumePdf: string;
    resumePreview: string;
    portfolioPdf: string;
    socials: { label: string; url: string; handle: string }[];
    coverLetter: string[];
  };
}
