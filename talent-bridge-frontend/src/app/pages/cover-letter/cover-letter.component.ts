import { Component } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { I18nService } from '../../services/i18n.service';
import { ResumeService } from '../../services/resume.service';
import { ToastService } from '../../services/toast.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-cover-letter',
  templateUrl: './cover-letter.component.html',
  styleUrls: ['./cover-letter.component.scss']
})
export class CoverLetterComponent {
  jobTitle = '';
  company = '';
  jobDesc = '';
  tone = 'Professional';
  letterLang = 'en';
  letterText = '';
  isGenerating = false;

  tones = ['Professional', 'Warm & Enthusiastic', 'Concise & Direct', 'Creative'];

  constructor(
    private http: HttpClient,
    public i18n: I18nService,
    private resumeService: ResumeService,
    private toast: ToastService,
    private router: Router
  ) {}

  t(k: string) { return this.i18n.t(k); }

  async generate() {
    if (!this.jobTitle || !this.company) {
      this.toast.show('⚠️ Please fill in the job title and company.'); return;
    }
    this.isGenerating = true;
    this.letterText = this.letterLang === 'fr' ? '⏳ Génération en cours…' : '⏳ Generating your cover letter…';
    const r = this.resumeService.resume;
    const name = `${r.firstName || '[Your Name]'} ${r.lastName || ''}`.trim();
    const skills = r.techSkills.join(', ');

    const prompt = this.letterLang === 'fr'
      ? `Écris une lettre de motivation professionnelle en français pour ${name} qui postule au poste de "${this.jobTitle}" chez "${this.company}".
Ton: ${this.tone}. Résumé: ${r.summary || 'Développeur expérimenté'}. Compétences: ${skills}.
Description du poste: ${this.jobDesc || 'Poste en développement logiciel'}.
Format: lettre formelle avec en-tête date, 3 paragraphes (intérêt/valeur/conclusion), formule de politesse.`
      : `Write a professional cover letter in English for ${name} applying for "${this.jobTitle}" at "${this.company}".
Tone: ${this.tone}. Summary: ${r.summary || 'Experienced developer'}. Skills: ${skills}.
Job description: ${this.jobDesc || 'Software development role'}.
Format: formal letter with date, 3 paragraphs (interest / value proposition / closing), professional sign-off.`;

    try {
      const res: any = await this.http.post('https://api.anthropic.com/v1/messages', {
        model: 'claude-sonnet-4-6', max_tokens: 1000,
        messages: [{ role: 'user', content: prompt }]
      }, { headers: new HttpHeaders({ 'Content-Type': 'application/json' }) }).toPromise();

      this.letterText = res?.content?.map((c: any) => c.text || '').join('') || 'Error generating letter.';
      this.toast.show('✅ Cover letter generated!');
    } catch {
      this.letterText = this.fallback(name);
      this.toast.show('✅ Cover letter ready! (demo mode)');
    }
    this.isGenerating = false;
  }

  fallback(name: string): string {
    const date = new Date().toLocaleDateString(this.letterLang === 'fr' ? 'fr-FR' : 'en-GB');
    if (this.letterLang === 'fr') {
      return `${name}\nParis, le ${date}\n\nObjet : Candidature au poste de ${this.jobTitle}\n\nMadame, Monsieur,\n\nC'est avec un vif intérêt que je vous soumets ma candidature pour le poste de ${this.jobTitle} au sein de ${this.company}. Passionné(e) par les technologies innovantes, je suis convaincu(e) de pouvoir apporter une réelle valeur ajoutée à votre équipe.\n\nMon parcours m'a permis de développer de solides compétences techniques et une capacité d'adaptation reconnue. Je suis particulièrement motivé(e) par la mission de ${this.company}.\n\nJe me tiens à votre disposition pour tout entretien.\n\nCordialement,\n${name}`;
    }
    return `${name}\nParis, ${date}\n\nDear Hiring Manager,\n\nI am writing to express my strong interest in the ${this.jobTitle} position at ${this.company}. With my expertise in software development and a passion for delivering impactful solutions, I am confident in my ability to contribute meaningfully to your team.\n\nThroughout my career, I have consistently demonstrated strong technical skills and collaborative spirit. I am particularly excited about ${this.company}'s innovative approach.\n\nI would welcome the opportunity to discuss how my background aligns with your needs.\n\nSincerely,\n${name}`;
  }

  copy() {
    if (!this.letterText) return;
    navigator.clipboard.writeText(this.letterText);
    this.toast.show('📋 Copied to clipboard!');
  }

  download() {
    const a = document.createElement('a');
    a.href = 'data:text/plain;charset=utf-8,' + encodeURIComponent(this.letterText);
    a.download = `cover_letter_${this.company.replace(/\s/g,'_')}.txt`;
    a.click();
    this.toast.show('⬇️ Downloading…');
  }
}
