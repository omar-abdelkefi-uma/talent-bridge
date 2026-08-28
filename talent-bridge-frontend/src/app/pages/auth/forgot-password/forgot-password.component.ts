import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastService } from '../../../services/toast.service';

type FpStep = 'email' | 'otp' | 'reset' | 'done';

@Component({
  selector: 'app-forgot-password',
  templateUrl: './forgot-password.component.html',
  styleUrls: ['./forgot-password.component.scss']
})
export class ForgotPasswordComponent {
  step: FpStep = 'email';
  isLoading = false;
  submitted = false;
  showPw = false;
  showCpw = false;
  otpDigits = ['', '', '', '', '', ''];

  emailForm: FormGroup;
  resetForm: FormGroup;

  constructor(private fb: FormBuilder, private router: Router, private toast: ToastService) {
    this.emailForm = this.fb.group({ email: ['', [Validators.required, Validators.email]] });
    this.resetForm = this.fb.group({
      password:        ['', [Validators.required, Validators.minLength(8)]],
      confirmPassword: ['', Validators.required],
    });
  }

  get ef() { return this.emailForm.controls; }
  get rf() { return this.resetForm.controls; }

  sendEmail() {
    this.submitted = true;
    if (this.emailForm.invalid) return;
    this.isLoading = true;
    setTimeout(() => { this.isLoading = false; this.submitted = false; this.step = 'otp'; this.toast.show('📧 Code sent to your email!'); }, 1500);
  }

  onOtpInput(e: any, index: number) {
    const val = e.target.value.replace(/\D/g,'').slice(-1);
    this.otpDigits[index] = val;
    if (val && index < 5) {
      const next = document.getElementById(`otp-${index+1}`);
      next?.focus();
    }
  }

  onOtpKey(e: KeyboardEvent, index: number) {
    if (e.key === 'Backspace' && !this.otpDigits[index] && index > 0) {
      const prev = document.getElementById(`otp-${index-1}`);
      prev?.focus();
    }
  }

  verifyOtp() {
    const code = this.otpDigits.join('');
    if (code.length < 6) { this.toast.show('⚠️ Enter all 6 digits.'); return; }
    this.isLoading = true;
    setTimeout(() => { this.isLoading = false; this.step = 'reset'; }, 1200);
  }

  resetPassword() {
    this.submitted = true;
    if (this.resetForm.invalid) return;
    if (this.rf['password'].value !== this.rf['confirmPassword'].value) {
      this.toast.show('⚠️ Passwords do not match.'); return;
    }
    this.isLoading = true;
    setTimeout(() => { this.isLoading = false; this.step = 'done'; }, 1400);
  }

  get passwordStrength(): number {
    const pw = this.rf['password'].value || '';
    let s = 0;
    if (pw.length >= 8) s++;
    if (/[A-Z]/.test(pw)) s++;
    if (/[0-9]/.test(pw)) s++;
    if (/[^A-Za-z0-9]/.test(pw)) s++;
    return s;
  }

  segClass(i: number): string {
    if (i >= this.passwordStrength) return '';
    return ['active-weak','active-fair','active-good','active-strong'][this.passwordStrength - 1];
  }
}
