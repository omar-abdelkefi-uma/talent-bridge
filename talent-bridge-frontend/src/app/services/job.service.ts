import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { environment } from '../../environments/environment';
import { ApiResponse } from '../models/auth';
import { ApplicationResponse, DashboardStats, JobResponse, Page } from '../models/application';
import { Job } from '../models/job';

/** Adapts the backend's JobResponse onto the frontend's display-oriented Job model. */
export function toDisplayJob(j: JobResponse): Job {
  const salary = j.salaryMin && j.salaryMax
    ? `${j.salaryMin / 1000}–${j.salaryMax / 1000}k€`
    : 'Not specified';
  return {
    id: j.id,
    title: j.title,
    company: j.company,
    location: j.location ?? (j.remote ? 'Remote' : 'Not specified'),
    type: 'Full-time',
    tags: [],
    salary,
    icon: '💼',
  };
}

@Injectable({ providedIn: 'root' })
export class JobService {
  private readonly jobsBase = `${environment.apiUrl}/api/jobs`;
  private readonly applicationsBase = `${environment.apiUrl}/api/applications`;

  constructor(private http: HttpClient) {}

  search(query?: string, page = 0, size = 20): Observable<Page<JobResponse>> {
    let params: Record<string, string> = { page: String(page), size: String(size) };
    if (query) params['q'] = query;
    return this.http.get<ApiResponse<Page<JobResponse>>>(this.jobsBase, { params }).pipe(map(res => res.data));
  }

  get(id: string): Observable<JobResponse> {
    return this.http.get<ApiResponse<JobResponse>>(`${this.jobsBase}/${id}`).pipe(map(res => res.data));
  }

  getMyApplications(): Observable<ApplicationResponse[]> {
    return this.http.get<ApiResponse<ApplicationResponse[]>>(`${this.applicationsBase}/mine`).pipe(map(res => res.data));
  }

  getMyStats(): Observable<DashboardStats> {
    return this.http.get<ApiResponse<DashboardStats>>(`${this.applicationsBase}/mine/stats`).pipe(map(res => res.data));
  }

  apply(jobId: string): Observable<ApplicationResponse> {
    return this.http.post<ApiResponse<ApplicationResponse>>(this.applicationsBase, { jobId, source: 'MANUAL' })
      .pipe(map(res => res.data));
  }
}
