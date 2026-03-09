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

export interface HealthData {
  id: string;
  heartRate: number;
  systolicBP: number;
  diastolicBP: number;
  date: string;
}

export enum Role {
  ADMIN = 'admin',
  USER = 'user',
}

export interface User {
  username: string;
  role: Role;
}
