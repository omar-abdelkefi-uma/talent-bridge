import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../../../services/auth.service';
import { ToastService } from '../../../services/toast.service';

@Component({
  selector: 'app-oauth-redirect',
  templateUrl: './oauth-redirect.component.html',
  styleUrls: ['./oauth-redirect.component.scss']
})
export class OauthRedirectComponent implements OnInit {
  errorMessage: string | null = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private authService: AuthService,
    private toast: ToastService
  ) {}

  ngOnInit(): void {
    const accessToken = this.route.snapshot.queryParamMap.get('accessToken');
    const refreshToken = this.route.snapshot.queryParamMap.get('refreshToken');

    if (!accessToken || !refreshToken) {
      this.errorMessage = 'Sign-in was cancelled or failed.';
      setTimeout(() => this.router.navigate(['/signin']), 1500);
      return;
    }

    this.authService.completeOAuthLogin(accessToken, refreshToken).subscribe({
      next: () => {
        this.toast.show('✅ Welcome back!');
        this.router.navigate(['/dashboard']);
      },
      error: () => {
        this.errorMessage = 'Could not complete sign-in. Please try again.';
        setTimeout(() => this.router.navigate(['/signin']), 1500);
      }
    });
  }
}
