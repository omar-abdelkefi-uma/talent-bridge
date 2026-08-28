import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';
import { ToastService } from '../../../services/toast.service';
import { AuthService } from '../../../services/auth.service';
import { environment } from '../../../../environments/environment';

@Component({
  selector: 'app-signin',
  templateUrl: './signin.component.html',
  styleUrls: ['./signin.component.scss']
})
export class SigninComponent {
  form: FormGroup;
  showPassword = false;
  isLoading = false;
  submitted = false;
  errorMessage: string | null = null;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private toast: ToastService,
    private authService: AuthService
  ) {
    this.form = this.fb.group({
      email:      ['', [Validators.required, Validators.email]],
      password:   ['', [Validators.required, Validators.minLength(6)]],
      rememberMe: [false]
    });
  }

  get f() { return this.form.controls; }

  submit() {
    this.submitted = true;
    this.errorMessage = null;
    if (this.form.invalid) return;
    this.isLoading = true;
    this.authService.login({ email: this.f['email'].value, password: this.f['password'].value }).subscribe({
      next: () => {
        this.isLoading = false;
        this.toast.show('✅ Welcome back!');
        this.router.navigate(['/dashboard']);
      },
      error: (err: HttpErrorResponse) => {
        this.isLoading = false;
        this.errorMessage = err.error?.message ?? 'Invalid email or password.';
      }
    });
  }

  signInWith(provider: 'github' | 'linkedin') {
    // Full-page redirect into auth-service's OAuth2 flow; it lands back on
    // /oauth2/redirect with tokens attached once the provider handshake completes.
    window.location.href = `${environment.apiUrl}/oauth2/authorization/${provider}`;
  }
}
