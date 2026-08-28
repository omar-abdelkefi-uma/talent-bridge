import { Component, OnInit } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';
import { ToastService, Toast } from './services/toast.service';
import { I18nService } from './services/i18n.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  toast: Toast = { message: '', visible: false };
  isAuthPage = false;
  isErrorPage = false;

  private authRoutes  = ['/signin', '/signup', '/forgot-password', '/oauth2/redirect'];
  private errorRoutes = ['/404', '/500'];

  constructor(
    public i18n: I18nService,
    private toastService: ToastService,
    private router: Router
  ) {}

  ngOnInit() {
    this.toastService.toast$.subscribe(t => this.toast = t);
    this.router.events.pipe(filter(e => e instanceof NavigationEnd)).subscribe((e: any) => {
      const url = e.urlAfterRedirects;
      this.isAuthPage  = this.authRoutes.some(r => url.startsWith(r));
      this.isErrorPage = this.errorRoutes.some(r => url.startsWith(r));
    });
  }
}
