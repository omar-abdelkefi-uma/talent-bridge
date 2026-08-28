import { Component } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { I18nService } from '../../services/i18n.service';
import { AuthService } from '../../services/auth.service';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-topbar',
  templateUrl: './topbar.component.html',
  styleUrls: ['./topbar.component.scss']
})
export class TopbarComponent {
  searchQuery = '';
  initials = '?';
  fullName = '';
  showNotifs = false;

  private pageTitles: Record<string, string> = {
    '/dashboard': 'Dashboard', '/resume': 'My Resume', '/cover-letter': 'Cover Letter',
    '/auto-apply': 'Auto Apply (n8n)', '/feed': 'Community Feed',
    '/messages': 'Messages', '/jobs': 'Browse Jobs'
  };
  currentTitle = 'Dashboard';

  constructor(private router: Router, public i18n: I18nService, public authService: AuthService) {
    this.router.events.pipe(filter(e => e instanceof NavigationEnd)).subscribe((e: any) => {
      this.currentTitle = this.pageTitles[e.urlAfterRedirects] ?? 'TalentBridge';
    });
    this.authService.currentUser$.subscribe(user => {
      this.fullName = user?.fullName ?? '';
      const parts = (user?.fullName ?? '').trim().split(/\s+/).filter(Boolean);
      this.initials = parts.length
        ? (parts[0][0] + (parts[parts.length - 1][0] ?? '')).toUpperCase()
        : (user?.email?.[0]?.toUpperCase() ?? '?');
    });
  }

  t(k: string) { return this.i18n.t(k); }

  logout() {
    this.authService.logout();
    this.router.navigate(['/signin']);
  }
}
