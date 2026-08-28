import { Component } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { I18nService, Lang } from '../../services/i18n.service';
import { ToastService } from '../../services/toast.service';
import { AuthService } from '../../services/auth.service';
import { filter } from 'rxjs/operators';

export type UserRole = 'seeker' | 'recruiter';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss']
})
export class SidebarComponent {
  currentRoute = '/dashboard';
  role: UserRole = 'seeker';
  lang: Lang = 'en';

  navItems = [
    { label: 'nav.dashboard', icon: '🏠', route: '/dashboard', section: 'nav.menu' },
    { label: 'nav.resume',    icon: '📄', route: '/resume' },
    { label: 'nav.cover',     icon: '✉️', route: '/cover-letter' },
    { label: 'nav.apply',     icon: '🚀', route: '/auto-apply' },
    { label: 'nav.feed',      icon: '📡', route: '/feed',     section: 'nav.community' },
    { label: 'nav.messages',  icon: '💬', route: '/messages' },
    { label: 'nav.jobs',      icon: '💼', route: '/jobs' },
  ];

  constructor(
    private router: Router,
    public i18n: I18nService,
    private toast: ToastService,
    private authService: AuthService
  ) {
    this.router.events.pipe(filter(e => e instanceof NavigationEnd)).subscribe((e: any) => {
      this.currentRoute = e.urlAfterRedirects;
    });
    this.i18n.lang$.subscribe(l => this.lang = l);
    // Reflects the signed-in account's actual role; switching here is a local UI preview only
    // (the backend has no endpoint to change a user's role after registration).
    this.authService.currentUser$.subscribe(user => {
      this.role = user?.role === 'RECRUITER' ? 'recruiter' : 'seeker';
    });
  }

  isActive(route: string): boolean { return this.currentRoute === route; }

  navigate(route: string) { this.router.navigate([route]); }

  setLang(l: Lang) {
    this.i18n.setLang(l);
    this.toast.show(l === 'fr' ? '🇫🇷 Langue : Français' : '🇬🇧 Language: English');
  }

  switchRole(r: UserRole) {
    this.role = r;
    this.toast.show(this.i18n.t(r === 'recruiter' ? 'role.recruiter' : 'role.seeker'));
  }

  t(key: string) { return this.i18n.t(key); }
}
