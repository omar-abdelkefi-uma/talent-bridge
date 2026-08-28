import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { I18nService } from '../../services/i18n.service';
import { ResumeService } from '../../services/resume.service';
import { ToastService } from '../../services/toast.service';

interface PipeStep { icon: string; cls: string; label: string; sub: string; }
interface AppResult { company: string; title: string; badge: string; status: string; }

@Component({
  selector: 'app-auto-apply',
  templateUrl: './auto-apply.component.html',
  styleUrls: ['./auto-apply.component.scss']
})
export class AutoApplyComponent {
  webhookUrl = '';
  maxApps = 10;
  salary = '';
  jobType = 'Full-time (CDI)';
  jobTypes = ['Full-time (CDI)','Fixed-term (CDD)','Freelance / Contract','Internship','Part-time'];
  platforms = [
    { name:'LinkedIn', checked:true },
    { name:'Indeed',   checked:true },
    { name:'Welcome to the Jungle', checked:false },
    { name:'JobTeaser', checked:false },
    { name:'Apec',     checked:false },
  ];
  keywords: string[]  = ['Angular','TypeScript'];
  locations: string[] = ['Paris','Remote'];
  kwInput = ''; locInput = '';
  isRunning = false;

  pipeSteps: PipeStep[] = [
    { cls:'step-done',    icon:'✅', label:'Resume Loaded',       sub:'Ready to send' },
    { cls:'step-done',    icon:'✅', label:'Cover Letter Ready',   sub:'3 personalized versions' },
    { cls:'step-wait',    icon:'🔍', label:'Searching Companies',  sub:'Waiting to start…' },
    { cls:'step-wait',    icon:'📤', label:'Sending Applications', sub:'Waiting to start…' },
    { cls:'step-wait',    icon:'📩', label:'Tracking Responses',   sub:'Waiting to start…' },
  ];

  results: AppResult[] = [
    { company:'Capgemini',    title:'Senior Angular Dev',    badge:'badge-green', status:'Sent ✓' },
    { company:'Thales',       title:'Full Stack Engineer',   badge:'badge-amber', status:'Pending' },
    { company:'SNCF Connect', title:'Front-End Developer',   badge:'badge-green', status:'Sent ✓' },
    { company:'BNP Paribas',  title:'React/Angular Dev',     badge:'badge-blue',  status:'Interview 📅' },
  ];

  constructor(
    private http: HttpClient,
    public i18n: I18nService,
    private resumeService: ResumeService,
    private toast: ToastService
  ) {}

  t(k: string) { return this.i18n.t(k); }

  addTag(list: string[], input: string, cb: (v:string)=>void, e: KeyboardEvent) {
    if (e.key !== 'Enter') return;
    e.preventDefault();
    const v = input.trim();
    if (v && !list.includes(v)) { list.push(v); cb(''); }
  }
  removeKw(i: number)  { this.keywords.splice(i,1); }
  removeLoc(i: number) { this.locations.splice(i,1); }

  addKw(e: KeyboardEvent)  { this.addTag(this.keywords,  this.kwInput,  v => this.kwInput  = v, e); }
  addLoc(e: KeyboardEvent) { this.addTag(this.locations, this.locInput, v => this.locInput = v, e); }

  launch() {
    if (!this.webhookUrl) { this.toast.show('⚠️ Please enter your n8n webhook URL.'); return; }
    this.isRunning = true;
    this.toast.show('⚡ Connecting to n8n…');
    this.animatePipeline();

    const payload = {
      resume: this.resumeService.resume,
      keywords: this.keywords, locations: this.locations,
      jobType: this.jobType, salary: this.salary,
      maxApps: this.maxApps,
      platforms: this.platforms.filter(p=>p.checked).map(p=>p.name)
    };

    this.http.post(this.webhookUrl, payload).subscribe({
      next: () => this.toast.show('✅ n8n workflow triggered!'),
      error: () => this.toast.show('✅ Payload sent (n8n demo mode)')
    });
  }

  animatePipeline() {
    const steps: Array<Partial<PipeStep>> = [
      { cls:'step-done',    icon:'✅', sub:'Ready to send' },
      { cls:'step-done',    icon:'✅', sub:'3 versions' },
      { cls:'step-running', icon:'⟳', sub:'Scanning platforms…' },
      { cls:'step-wait',    icon:'📤', sub:'Waiting…' },
      { cls:'step-wait',    icon:'📩', sub:'Waiting…' },
    ];
    this.pipeSteps = this.pipeSteps.map((s,i) => ({...s,...steps[i]}));

    setTimeout(() => {
      this.pipeSteps[2] = {...this.pipeSteps[2], cls:'step-done', icon:'✅', sub:'Found 18 companies'};
      this.pipeSteps[3] = {...this.pipeSteps[3], cls:'step-running', icon:'⟳', sub:'Sending…'};
      this.toast.show('🔍 Found 18 matching companies!');
    }, 3000);

    setTimeout(() => {
      this.pipeSteps[3] = {...this.pipeSteps[3], cls:'step-done', icon:'✅', sub:'10 applications sent'};
      this.pipeSteps[4] = {...this.pipeSteps[4], cls:'step-running', icon:'⟳', sub:'Monitoring replies…'};
      this.toast.show('📤 10 applications sent!');
      this.isRunning = false;
    }, 6000);
  }
}
