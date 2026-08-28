import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export type Lang = 'en' | 'fr';

const translations: Record<Lang, Record<string, string>> = {
  en: {
    'nav.dashboard': 'Dashboard', 'nav.resume': 'My Resume', 'nav.cover': 'Cover Letter',
    'nav.apply': 'Auto Apply (n8n)', 'nav.feed': 'Feed', 'nav.messages': 'Messages', 'nav.jobs': 'Browse Jobs',
    'nav.menu': 'MENU', 'nav.community': 'COMMUNITY',
    'dash.hello': 'Good morning 👋', 'dash.sub': "Here's what's happening with your job search today.",
    'dash.edit_resume': '✏️ Update Resume', 'dash.recent_apps': '📋 Recent Applications',
    'dash.pipeline': '⚡ n8n Automation', 'dash.suggested': '💡 Suggested Jobs',
    'stat.applications': 'Applications Sent', 'stat.interviews': 'Interviews Scheduled',
    'stat.views': 'Profile Views', 'stat.completion': 'Profile Completion',
    'resume.title': '📄 My Resume', 'resume.sub': 'Fill in your profile — AI will generate your CV and cover letter.',
    'resume.save': '💾 Save Resume', 'resume.preview': '👁 Preview',
    'ws.personal': 'Personal', 'ws.experience': 'Experience', 'ws.education': 'Education',
    'ws.skills': 'Skills', 'ws.extras': 'Extras',
    'form.personal': 'Personal Information', 'form.firstname': 'First Name *', 'form.lastname': 'Last Name *',
    'form.email': 'Email *', 'form.phone': 'Phone', 'form.location': 'City / Country',
    'form.linkedin': 'LinkedIn URL', 'form.portfolio': 'Portfolio / GitHub', 'form.summary': 'Professional Summary *',
    'form.experience': 'Work Experience', 'form.add_exp': '+ Add Experience',
    'form.education': 'Education', 'form.add_edu': '+ Add',
    'form.skills': 'Skills & Technologies', 'form.tech_skills': 'Technical Skills',
    'form.soft_skills': 'Soft Skills', 'form.languages': 'Languages',
    'form.domain': 'Target Domain', 'form.seniority': 'Seniority Level',
    'form.extras': 'Certifications & Extras', 'form.availability': 'Availability', 'form.hobbies': 'Interests',
    'cover.title': '✉️ Cover Letter Generator', 'cover.sub': 'AI crafts a personalized cover letter for each job.',
    'cover.job_info': 'Target Job Info', 'cover.generate': '✨ Generate with AI', 'cover.preview': 'Preview',
    'apply.title': '🚀 Auto Apply via n8n', 'apply.sub': 'Let automation find and apply to jobs for you.',
    'apply.launch': '⚡ Launch Automation', 'apply.config': 'Search Configuration',
    'apply.pipeline': '📊 Automation Pipeline', 'apply.results': '📬 Latest Results',
    'feed.title': '📡 Community Feed', 'feed.sub': 'Share opportunities and connect with the community.',
    'feed.all': 'All', 'feed.opps': '💼 Opportunities', 'feed.tips': '💡 Tips', 'feed.publish': 'Publish',
    'msg.title': '💬 Messages', 'msg.new': '+ New Message', 'msg.send': 'Send',
    'jobs.title': '💼 Browse Jobs', 'jobs.sub': 'Discover opportunities matched to your profile.',
    'btn.back': '← Back', 'btn.next': 'Next →', 'btn.cancel': 'Cancel', 'btn.copy': '📋 Copy',
    'role.seeker': '🔍 Job Seeker', 'role.recruiter': '🏢 Recruiter',
    'search.placeholder': 'Search jobs, people…',
  },
  fr: {
    'nav.dashboard': 'Tableau de bord', 'nav.resume': 'Mon CV', 'nav.cover': 'Lettre de motivation',
    'nav.apply': 'Candidature auto (n8n)', 'nav.feed': "Fil d'actualité", 'nav.messages': 'Messages', 'nav.jobs': "Offres d'emploi",
    'nav.menu': 'MENU', 'nav.community': 'COMMUNAUTÉ',
    'dash.hello': 'Bonjour 👋', 'dash.sub': "Voici l'état de votre recherche d'emploi aujourd'hui.",
    'dash.edit_resume': '✏️ Modifier le CV', 'dash.recent_apps': '📋 Candidatures récentes',
    'dash.pipeline': '⚡ Statut n8n', 'dash.suggested': '💡 Offres suggérées',
    'stat.applications': 'Candidatures envoyées', 'stat.interviews': 'Entretiens planifiés',
    'stat.views': 'Vues du profil', 'stat.completion': 'Complétion du profil',
    'resume.title': '📄 Mon CV', 'resume.sub': "Remplissez votre profil — l'IA générera votre CV.",
    'resume.save': '💾 Enregistrer', 'resume.preview': '👁 Aperçu',
    'ws.personal': 'Personnel', 'ws.experience': 'Expérience', 'ws.education': 'Formation',
    'ws.skills': 'Compétences', 'ws.extras': 'Autres',
    'form.personal': 'Informations personnelles', 'form.firstname': 'Prénom *', 'form.lastname': 'Nom *',
    'form.email': 'Email *', 'form.phone': 'Téléphone', 'form.location': 'Ville / Pays',
    'form.linkedin': 'URL LinkedIn', 'form.portfolio': 'Portfolio / GitHub', 'form.summary': 'Résumé professionnel *',
    'form.experience': 'Expérience professionnelle', 'form.add_exp': '+ Ajouter une expérience',
    'form.education': 'Formation', 'form.add_edu': '+ Ajouter',
    'form.skills': 'Compétences & Technologies', 'form.tech_skills': 'Compétences techniques',
    'form.soft_skills': 'Soft skills', 'form.languages': 'Langues',
    'form.domain': 'Domaine cible', 'form.seniority': "Niveau d'expérience",
    'form.extras': 'Certifications & Autres', 'form.availability': 'Disponibilité', 'form.hobbies': "Centres d'intérêt",
    'cover.title': '✉️ Générateur de lettre de motivation', 'cover.sub': "L'IA rédige une lettre personnalisée pour chaque offre.",
    'cover.job_info': 'Informations sur le poste', 'cover.generate': "✨ Générer avec l'IA", 'cover.preview': 'Aperçu',
    'apply.title': '🚀 Candidature automatique via n8n', 'apply.sub': "L'automatisation trouve et postule aux offres pour vous.",
    'apply.launch': "⚡ Lancer l'automatisation", 'apply.config': 'Configuration de la recherche',
    'apply.pipeline': "📊 Pipeline d'automatisation", 'apply.results': '📬 Derniers résultats',
    'feed.title': "📡 Fil de la communauté", 'feed.sub': 'Partagez des offres et connectez-vous avec la communauté.',
    'feed.all': 'Tout', 'feed.opps': '💼 Offres', 'feed.tips': '💡 Conseils', 'feed.publish': 'Publier',
    'msg.title': '💬 Messages', 'msg.new': '+ Nouveau message', 'msg.send': 'Envoyer',
    'jobs.title': "💼 Offres d'emploi", 'jobs.sub': 'Découvrez les opportunités correspondant à votre profil.',
    'btn.back': '← Retour', 'btn.next': 'Suivant →', 'btn.cancel': 'Annuler', 'btn.copy': '📋 Copier',
    'role.seeker': '🔍 Chercheur d\'emploi', 'role.recruiter': '🏢 Recruteur',
    'search.placeholder': 'Rechercher offres, personnes…',
  }
};

@Injectable({ providedIn: 'root' })
export class I18nService {
  private langSubject = new BehaviorSubject<Lang>('en');
  lang$ = this.langSubject.asObservable();

  get lang(): Lang { return this.langSubject.value; }

  setLang(l: Lang) { this.langSubject.next(l); }

  t(key: string): string {
    return translations[this.lang][key] ?? key;
  }
}
