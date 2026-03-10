export interface Comment {
  id: string;
  postId: string;
  content: string;
  createdAt: string;
}

export interface Post {
  id: string;
  title: string;
  content: string;
  category: string;
  likes: number;
  createdAt: string;
  comments: Comment[];
}

export interface Medication {
  id: string;
  name: string;
  time: string;
  dosage: string;
  frequency: 'daily' | 'weekly' | 'monthly';
  repeat: boolean;
  logs: string[];
}

export interface MedicalReport {
  id: string;
  title: string;
  date: string;
  summary: string;
}

export interface Consultation {
  id: string;
  doctorName: string;
  date: string;
  summary: string;
}

export interface HealthData {
  id: string;
  heartRate: number;
  systolicBP: number;
  diastolicBP: number;
  bloodGlucose: number;
  sleepHours: number;
  date: string;
}

export interface VolunteerRequest {
  id: string;
  name: string;
  address: string;
  phone: string;
  serviceType: string;
  date: string;
  status: 'pending' | 'completed';
}

export enum Role {
  ADMIN = 'admin',
  USER = 'user',
}

export interface User {
  username: string;
  role: Role;
}
