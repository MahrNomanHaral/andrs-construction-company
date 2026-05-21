export interface Service {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  benefits: string[];
  materials: string[];
  imageUrl: string;
  iconName: string; // Lucide icon reference
}

export interface Project {
  id: string;
  title: string;
  category: 'Flooring' | 'Tile' | 'Remodel';
  location: string;
  description: string;
  beforeUrl: string;
  afterUrl: string;
  galleryUrls: string[];
  specs: { label: string; value: string }[];
}

export interface Review {
  id: string;
  name: string;
  location: string;
  rating: number;
  text: string;
  date: string;
  verified: boolean;
}

export interface ConsultationRequest {
  id: string;
  name: string;
  phone: string;
  email: string;
  serviceType: string;
  timeline: string;
  details: string;
  status: 'pending' | 'responded';
  createdAt: string;
}

export interface ServiceCoverageArea {
  neighborhood: string;
  completedProjects: number;
  featuredProject: string;
}
