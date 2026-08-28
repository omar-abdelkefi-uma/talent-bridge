import { Component, OnDestroy, OnInit } from '@angular/core';
import { Subject, forkJoin, of } from 'rxjs';
import { catchError, debounceTime } from 'rxjs/operators';
import { I18nService } from '../../services/i18n.service';
import { ToastService } from '../../services/toast.service';
import { JobService, toDisplayJob } from '../../services/job.service';
import { Job } from '../../models/job';
import { ApplicationResponse } from '../../models/application';

@Component({
  selector: 'app-jobs',
  templateUrl: './jobs.component.html',
  styleUrls: ['./jobs.component.scss']
})
export class JobsComponent implements OnInit, OnDestroy {
  searchQuery = '';
  filterType = '';
  filterLoc = '';
  loading = false;

  jobs: Job[] = [];

  private searchChanged = new Subject<void>();

  constructor(public i18n: I18nService, private toast: ToastService, private jobService: JobService) {}

  ngOnInit() {
    this.load();
    this.searchChanged.pipe(debounceTime(300)).subscribe(() => this.load());
  }

  ngOnDestroy() {
    this.searchChanged.complete();
  }

  onSearchInput() {
    this.searchChanged.next();
  }

  load() {
    this.loading = true;
    forkJoin({
      page: this.jobService.search(this.searchQuery || undefined),
      // Applying is only possible once signed in as a seeker, but browsing (this page) is
      // public - fall back to "no applications known" rather than failing the whole load.
      applications: this.jobService.getMyApplications().pipe(catchError(() => of([] as ApplicationResponse[]))),
    }).subscribe({
      next: ({ page, applications }) => {
        const appliedJobIds = new Set(applications.map(a => a.jobId));
        this.jobs = page.content.map(j => {
          const job = toDisplayJob(j);
          job.applied = appliedJobIds.has(job.id as string);
          return job;
        });
        this.loading = false;
      },
      error: () => {
        this.toast.show('⚠️ Could not load jobs right now.');
        this.loading = false;
      }
    });
  }

  t(k: string) { return this.i18n.t(k); }

  get filtered(): Job[] {
    return this.jobs.filter(j => {
      const matchT = !this.filterType || j.type.includes(this.filterType);
      const matchL = !this.filterLoc || j.location.includes(this.filterLoc);
      return matchT && matchL;
    });
  }

  apply(j: Job) {
    this.jobService.apply(String(j.id)).subscribe({
      next: () => {
        j.applied = true;
        this.toast.show(`🚀 Applied to ${j.company}!`);
      },
      error: (err) => {
        const message = err.status === 400 ? 'You already applied to this job.' : 'Could not apply right now.';
        this.toast.show(`⚠️ ${message}`);
      }
    });
  }

  save(j: Job)  { j.saved = !j.saved; this.toast.show(j.saved ? `📌 Saved ${j.company}` : `Unsaved`); }
}
