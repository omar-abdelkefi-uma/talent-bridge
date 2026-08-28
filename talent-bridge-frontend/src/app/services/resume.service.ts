import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Resume } from '../models/resume';

const EMPTY_RESUME: Resume = {
  firstName: '', lastName: '', email: '', phone: '', location: '',
  linkedin: '', portfolio: '', summary: '', techSkills: ['Angular', 'TypeScript', 'Python'],
  softSkills: ['Leadership'], languages: ['French (C2)', 'English (B2)'],
  certifications: [], domain: 'Software Development', seniority: 'Mid-Level (3–6 yrs)',
  availability: 'Immediately', hobbies: '', experiences: [], education: []
};

@Injectable({ providedIn: 'root' })
export class ResumeService {
  private resumeSubject = new BehaviorSubject<Resume>({ ...EMPTY_RESUME });
  resume$ = this.resumeSubject.asObservable();

  get resume(): Resume { return this.resumeSubject.value; }

  update(partial: Partial<Resume>) {
    this.resumeSubject.next({ ...this.resumeSubject.value, ...partial });
  }

  save(resume: Resume) {
    this.resumeSubject.next(resume);
    localStorage.setItem('tb_resume', JSON.stringify(resume));
  }

  load() {
    const stored = localStorage.getItem('tb_resume');
    if (stored) this.resumeSubject.next(JSON.parse(stored));
  }
}
