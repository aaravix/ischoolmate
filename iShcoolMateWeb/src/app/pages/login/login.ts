import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { AuthService } from '../../dashboard/auth/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  loginMode: 'email' | 'otp' = 'email';
  username = '';
  mobileNumber = '';
  otp = '';
  password = '';
  showPassword = false;
  otpRequested = false;
  errorMessage = '';
  infoMessage = '';

  setLoginMode(mode: 'email' | 'otp'): void {
    this.loginMode = mode;
    this.errorMessage = '';
    this.infoMessage = '';
    this.otp = '';
    this.otpRequested = false;
  }

  onMobileChanged(): void {
    this.otp = '';
    this.otpRequested = false;
    this.errorMessage = '';
    this.infoMessage = '';
  }

  requestOtp(): void {
    if (!this.isValidMobile()) {
      this.errorMessage = 'Enter a valid 10-digit mobile number.';
      return;
    }
    this.otpRequested = true;
    this.errorMessage = '';
    this.infoMessage = 'SMS delivery is not connected here. Use the local access code listed in content.md.';
  }

  login(): void {
    if (this.loginMode === 'email') {
      if (!this.isValidEmail() || !this.password) {
        this.errorMessage = 'Enter a valid email address and password.';
        return;
      }
      if (!this.auth.login(this.username, this.password)) {
        this.errorMessage = 'The email address or password is incorrect.';
        return;
      }
      this.openDashboard();
      return;
    }

    if (!this.isValidMobile() || !this.otpRequested || !/^\d{6}$/.test(this.otp)) {
      this.errorMessage = 'Enter a valid mobile number and the 6-digit one-time code.';
      return;
    }
    if (!this.auth.loginWithMobileOtp(this.mobileNumber, this.otp)) {
      this.errorMessage = 'The mobile number or one-time code is incorrect.';
      return;
    }
    this.openDashboard();
  }

  isValidEmail(): boolean {
    return /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(this.username.trim());
  }

  isValidMobile(): boolean {
    return /^[6-9]\d{9}$/.test(this.mobileNumber.trim());
  }

  private openDashboard(): void {
    this.errorMessage = '';
    this.infoMessage = '';
    void this.router.navigate(['/dashboard']);
  }
}
