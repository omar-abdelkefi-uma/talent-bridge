import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, AbstractControl, ValidationErrors } from '@angular/forms';
import { Router } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';
import { ToastService } from '../../../services/toast.service';
import { AuthService } from '../../../services/auth.service';
import { Role } from '../../../models/auth';
import { environment } from '../../../../environments/environment';

function passwordMatch(group: AbstractControl): ValidationErrors | null {
  const pw  = group.get('password')?.value;
  const cpw = group.get('confirmPassword')?.value;
  return pw && cpw && pw !== cpw ? { mismatch: true } : null;
}

@Component({
  selector: 'app-signup',
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.scss']
})
export class SignupComponent {
  form: FormGroup;
  showPassword = false;
  showConfirm  = false;
  isLoading    = false;
  submitted    = false;
  errorMessage: string | null = null;
  step = 1; // 2-step registration

  roles = [
    { value: 'seeker',    label: '🔍 Job Seeker',  desc: 'I am looking for a job' },
    { value: 'recruiter', label: '🏢 Recruiter',    desc: 'I am hiring talent' },
  ];
  selectedRole = 'seeker';

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private toast: ToastService,
    private authService: AuthService
  ) {
    this.form = this.fb.group({
      firstName: ['', Validators.required],
      lastName:  ['', Validators.required],
      email:     ['', [Validators.required, Validators.email]],
      password:  ['', [Validators.required, Validators.minLength(8)]],
      confirmPassword: ['', Validators.required],
      role:      ['seeker', Validators.required],
      terms:     [false, Validators.requiredTrue],
    }, { validators: passwordMatch });
  }

  get f() { return this.form.controls; }

  get passwordStrength(): number {
    const pw = this.f['password'].value || '';
    let score = 0;
    if (pw.length >= 8)          score++;
    if (/[A-Z]/.test(pw))        score++;
    if (/[0-9]/.test(pw))        score++;
    if (/[^A-Za-z0-9]/.test(pw)) score++;
    return score;
  }

  get strengthLabel(): string {
    return ['','Weak','Fair','Good','Strong'][this.passwordStrength] || '';
  }

  segClass(index: number): string {
    if (index >= this.passwordStrength) return '';
    const labels = ['active-weak','active-fair','active-good','active-strong'];
    return labels[this.passwordStrength - 1];
  }

  nextStep() {
    this.submitted = true;
    if (this.f['firstName'].invalid || this.f['lastName'].invalid || this.f['email'].invalid) return;
    this.submitted = false;
    this.step = 2;
  }

  submit() {
    this.submitted = true;
    this.errorMessage = null;
    if (this.form.invalid) return;
    this.isLoading = true;
    const role: Role = this.selectedRole === 'recruiter' ? 'RECRUITER' : 'SEEKER';
    this.authService.register({
      email: this.f['email'].value,
      password: this.f['password'].value,
      fullName: `${this.f['firstName'].value} ${this.f['lastName'].value}`.trim(),
      role
    }).subscribe({
      next: () => {
        this.isLoading = false;
        this.toast.show('🎉 Account created! Welcome to TalentBridge!');
        this.router.navigate(['/dashboard']);
      },
      error: (err: HttpErrorResponse) => {
        this.isLoading = false;
        this.errorMessage = err.error?.message ?? 'Could not create your account. Please try again.';
      }
    });
  }

  signUpWith(provider: 'github' | 'linkedin') {
    window.location.href = `${environment.apiUrl}/oauth2/authorization/${provider}`;
  }

  selectRole(r: string) { this.selectedRole = r; this.form.patchValue({ role: r }); }
}
