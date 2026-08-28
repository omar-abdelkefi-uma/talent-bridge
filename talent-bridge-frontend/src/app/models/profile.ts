import { Role } from './auth';

export interface ProfileResponse {
  userId: string;
  email: string;
  fullName: string | null;
  role: Role;
  headline: string | null;
  bio: string | null;
  location: string | null;
  phone: string | null;
  avatarUrl: string | null;
  completionPercent: number;
}
