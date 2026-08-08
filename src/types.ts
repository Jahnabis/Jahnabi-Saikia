export interface CaseStudy {
  id: string;
  title: string;
  category: string;
  subcategory: string;
  readTime: string;
  date: string;
  summary: string;
  image: string;
  clientType: string;
  challenge: string;
  approach: string;
  impact: string[];
  fullContent?: string;
  citations?: string[];
  deliverables: string[];
  isSample?: boolean;
  pdfUrl?: string;
  pdfFileName?: string;
  externalUrl?: string;
}

export interface NewsletterEdition {
  id: string;
  moduleNumber: string;
  title: string;
  subtitle: string;
  topic: string;
  readTime: string;
  publishDate: string;
  excerpt: string;
  keyTakeaways: string[];
  citations: { number: number; citation: string; pmid?: string }[];
  contentHtml: string;
  featuredImage?: string;
}

export interface ExpertiseItem {
  id: string;
  title: string;
  category: 'Writing' | 'Strategy' | 'Research' | 'Education';
  description: string;
  deliverables: string[];
  impactNote: string;
}

export interface ServicePackage {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  idealFor: string;
  deliverables: string[];
  industries: string[];
  timeline: string;
  badge?: string;
}

export interface ResearchPaper {
  id: string;
  year: string;
  institution: 'ICMR' | 'NIPER' | 'Clinical Research' | 'Journal Publication';
  title: string;
  journalOrGrant: string;
  role: string;
  abstract: string;
  doiOrRef?: string;
  externalUrl?: string;
  keyFindings: string[];
  citationsCount?: number;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  organization: string;
  type: string;
}
