export type ApplicationStatus = 'SENT' | 'INTERVIEW' | 'PENDING' | 'REJECTED';
export type ApplicationSource = 'MANUAL' | 'AUTO_APPLY';

export interface ApplicationResponse {
  id: string;
  jobId: string;
  seekerId: string;
  status: ApplicationStatus;
  source: ApplicationSource;
  appliedAt: string;
  updatedAt: string;
}

export interface DashboardStats {
  applicationsSent: number;
  interviewsScheduled: number;
}

export interface JobResponse {
  id: string;
  title: string;
  company: string;
  location: string | null;
  remote: boolean;
  description: string | null;
  salaryMin: number | null;
  salaryMax: number | null;
  recruiterId: string;
  postedAt: string;
}

export interface Page<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  number: number;
  size: number;
}
