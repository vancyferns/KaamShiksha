// Core data models for KaamShiksha platform

export interface UserProfile {
  id: string;
  email: string | null;
  name: string;
  location: string; // e.g., "Pandharkawada, Maharashtra"
  bio: string;
  role: 'seeker' | 'giver';
  createdAt: string;
  
  // Seeker-specific
  interests?: string[]; // e.g., ['Repair', 'Sales']
  
  // Giver-specific
  businessName?: string;
  businessAddress?: string;
}

export interface Internship {
  id: string;
  giverId: string; // ID of the business
  giverName: string;
  giverBusinessName: string;
  
  title: string; // e.g., "Tyre Changing & Basic Bike Repair"
  domain: string; // e.g., "Repair & Maintenance"
  description: string;
  stipend: number; // e.g., 1500
  duration: string; // e.g., "2 weeks, 3 hrs/day"
  status: 'open' | 'active' | 'completed'; // 'open' = new, 'active' = seeker accepted
  createdAt: string;
  
  seekerId?: string | null; // ID of the seeker who accepted
  seekerName?: string | null;
}

export interface Certificate {
  id: string;
  seekerId: string;
  seekerName: string;
  giverBusinessName: string;
  skillLearned: string; // e.g., "Tyre Changing & Basic Bike Repair"
  issuedOn: string; // ISO date string
  verificationUrl: string;
}

export interface AuthUser {
  id: string;
  email: string | null;
  name: string;
}

export interface InternshipApplication {
  id: string;
  internshipId: string;
  seekerId: string;
  seekerName: string;
  message: string;
  status: 'pending' | 'accepted' | 'rejected';
  createdAt: string;
}