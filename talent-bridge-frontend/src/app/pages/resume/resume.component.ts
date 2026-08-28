import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormArray, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { I18nService } from '../../services/i18n.service';
import { ResumeService } from '../../services/resume.service';
import { ToastService } from '../../services/toast.service';

@Component({
  selector: 'app-resume',
  templateUrl: './resume.component.html',
  styleUrls: ['./resume.component.scss']
})
export class ResumeComponent implements OnInit {
  form!: FormGroup;
  activeStep = 1;
  showPreview = false;

  domains = ['Software Development','Data Science / AI','Design / UX','Marketing / Communication','Finance / Accounting','Human Resources','Engineering','Healthcare','Education','Other'];
  seniorities = ['Internship / Entry Level','Junior (1–3 yrs)','Mid-Level (3–6 yrs)','Senior (6+ yrs)','Lead / Manager','Executive'];
  availabilities = ['Immediately','In 1 month','In 3 months','Open to discuss'];

  techSkills: string[] = ['Angular', 'TypeScript', 'Python'];
  softSkills: string[] = ['Leadership'];
  languages: string[] = ['French (C2)', 'English (B2)'];
  certifications: string[] = [];

  tagInputs: Record<string, string> = { tech: '', soft: '', lang: '', cert: '' };

  constructor(
    private fb: FormBuilder,
    public i18n: I18nService,
    private resumeService: ResumeService,
    private toast: ToastService,
    private router: Router
  ) {}

  ngOnInit() {
    const r = this.resumeService.resume;
    this.form = this.fb.group({
      firstName:    [r.firstName,    Validators.required],
      lastName:     [r.lastName,     Validators.required],
      email:        [r.email,        [Validators.required, Validators.email]],
      phone:        [r.phone],
      location:     [r.location],
      linkedin:     [r.linkedin],
      portfolio:    [r.portfolio],
      summary:      [r.summary,      Validators.required],
      domain:       [r.domain],
      seniority:    [r.seniority],
      availability: [r.availability],
      hobbies:      [r.hobbies],
      experiences:  this.fb.array(r.experiences.length ? r.experiences.map(e => this.expGroup(e)) : [this.expGroup()]),
      education:    this.fb.array(r.education.length   ? r.education.map(e => this.eduGroup(e))   : [this.eduGroup()]),
    });
    this.techSkills     = [...r.techSkills];
    this.softSkills     = [...r.softSkills];
    this.languages      = [...r.languages];
    this.certifications = [...r.certifications];
  }

  expGroup(v?: any): FormGroup {
    return this.fb.group({ id: [v?.id||Date.now().toString()], jobTitle:[v?.jobTitle||''], company:[v?.company||''], startDate:[v?.startDate||''], endDate:[v?.endDate||''], location:[v?.location||''], description:[v?.description||''] });
  }
  eduGroup(v?: any): FormGroup {
    return this.fb.group({ id: [v?.id||Date.now().toString()], degree:[v?.degree||''], school:[v?.school||''], graduationYear:[v?.graduationYear||''] });
  }

  get experiences(): FormArray { return this.form.get('experiences') as FormArray; }
  get education(): FormArray   { return this.form.get('education')   as FormArray; }

  addExp() { this.experiences.push(this.expGroup()); }
  removeExp(i: number) { this.experiences.removeAt(i); }
  addEdu() { this.education.push(this.eduGroup()); }
  removeEdu(i: number) { this.education.removeAt(i); }

  addTag(type: string, event: KeyboardEvent) {
    if (event.key !== 'Enter') return;
    event.preventDefault();
    const val = this.tagInputs[type].trim();
    if (!val) return;
    if (type === 'tech') this.techSkills.push(val);
    else if (type === 'soft') this.softSkills.push(val);
    else if (type === 'lang') this.languages.push(val);
    else if (type === 'cert') this.certifications.push(val);
    this.tagInputs[type] = '';
  }

  removeTag(type: string, i: number) {
    if (type === 'tech') this.techSkills.splice(i, 1);
    else if (type === 'soft') this.softSkills.splice(i, 1);
    else if (type === 'lang') this.languages.splice(i, 1);
    else if (type === 'cert') this.certifications.splice(i, 1);
  }

  save() {
    const val = { ...this.form.value, techSkills: this.techSkills, softSkills: this.softSkills, languages: this.languages, certifications: this.certifications };
    this.resumeService.save(val);
    this.toast.show('✅ Resume saved successfully!');
  }

  saveAndNext() { this.save(); this.router.navigate(['/cover-letter']); }

  stepStatus(n: number): string {
    if (n < this.activeStep) return 'done';
    if (n === this.activeStep) return 'active';
    return '';
  }

  t(k: string) { return this.i18n.t(k); }

  get previewData() {
    const v = this.form.value;
    return { name: `${v.firstName} ${v.lastName}`, email: v.email, summary: v.summary, skills: this.techSkills.join(', '), domain: v.domain };
  }
}
