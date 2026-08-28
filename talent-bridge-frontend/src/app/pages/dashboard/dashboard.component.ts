import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { forkJoin, of } from 'rxjs';
import { catchError, map, switchMap } from 'rxjs/operators';
import { I18nService } from '../../services/i18n.service';
import { JobService, toDisplayJob } from '../../services/job.service';
import { ProfileService } from '../../services/profile.service';
import { AuthService } from '../../services/auth.service';
import { Job } from '../../models/job';
import { ApplicationResponse, ApplicationStatus, JobResponse } from '../../models/application';

interface AppEntry { company: string; title: string; badge: string; status: string; }
interface PipeStep { icon: string; cls: string; label: string; sub: string; }
interface StatEntry { icon: string; value: number | null; label: string; delta: string | null; percent?: number; }

const STATUS_DISPLAY: Record<ApplicationStatus, { badge: string; label: string }> = {
  SENT:      { badge: 'badge-green', label: 'Sent ✓' },
  INTERVIEW: { badge: 'badge-blue',  label: 'Interview 📅' },
  PENDING:   { badge: 'badge-amber', label: 'Pending' },
  REJECTED:  { badge: 'badge-red',   label: 'Rejected' },
};

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  recentApps: AppEntry[] = [];
  suggestedJobs: Job[] = [];
  stats: StatEntry[] = [];

  // The Auto Apply pipeline only has real steps once a run has been triggered from that page;
  // this stays a static preview here rather than polling automation-service for a run that
  // may not exist yet.
  pipeSteps: PipeStep[] = [
    { cls: 'step-done', icon: '✅', label: 'Resume Loaded', sub: 'Complete your resume to get started' },
  ];

  constructor(
    public i18n: I18nService,
    private router: Router,
    private jobService: JobService,
    private profileService: ProfileService,
    public authService: AuthService
  ) {}

  ngOnInit() {
    this.loadStats();
    this.loadRecentApplications();
    this.loadSuggestedJobs();
  }

  t(k: string) { return this.i18n.t(k); }
  goTo(route: string) { this.router.navigate([route]); }

  private loadStats() {
    forkJoin({
      appStats: this.jobService.getMyStats().pipe(catchError(() => of({ applicationsSent: 0, interviewsScheduled: 0 }))),
      profile: this.profileService.getMyProfile().pipe(catchError(() => of(null))),
    }).subscribe(({ appStats, profile }) => {
      this.stats = [
        { icon: '📬', value: appStats.applicationsSent, label: 'stat.applications', delta: null },
        { icon: '📅', value: appStats.interviewsScheduled, label: 'stat.interviews', delta: null },
        { icon: '👁️', value: 0, label: 'stat.views', delta: null },
        { icon: '✅', value: null, label: 'stat.completion', delta: null, percent: profile?.completionPercent ?? 0 },
      ];
    });
  }

  private loadRecentApplications() {
    this.jobService.getMyApplications().pipe(
      switchMap((apps: ApplicationResponse[]) => {
        const recent = apps.slice(0, 4);
        if (recent.length === 0) return of([]);
        // Applications only carry a jobId - fetch each job so the card can show a title/company.
        return forkJoin(recent.map(app =>
          this.jobService.get(app.jobId).pipe(
            map(job => ({ app, job })),
            catchError(() => of({ app, job: null }))
          )
        ));
      }),
      catchError(() => of([] as { app: ApplicationResponse; job: JobResponse | null }[]))
    ).subscribe(entries => {
      this.recentApps = entries.map(({ app, job }) => {
        const display = STATUS_DISPLAY[app.status];
        return {
          company: job?.company ?? 'Unknown company',
          title: job?.title ?? 'Job no longer available',
          badge: display.badge,
          status: display.label
        };
      });
    });
  }

  private loadSuggestedJobs() {
    this.jobService.search(undefined, 0, 3).pipe(
      catchError(() => of({ content: [], totalElements: 0, totalPages: 0, number: 0, size: 0 }))
    ).subscribe(page => {
      this.suggestedJobs = page.content.map(toDisplayJob);
    });
  }
}
