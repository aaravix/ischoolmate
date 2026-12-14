import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  loginMode: 'email' | 'otp' = 'email';
  username = '';
  mobileNumber = '';
  otp = '';
  password = '';
  role = 'ADMIN';

  rememberMe = false;
  showPassword = false;
  otpRequested = false;

  setLoginMode(mode: 'email' | 'otp'): void {
    this.loginMode = mode;
    this.otp = '';
    this.otpRequested = false;
  }

  onMobileChanged(): void {
    this.otp = '';
    this.otpRequested = false;
  }

  requestOtp(): void {
    if (!this.isValidMobile()) {
      return;
    }

    console.log('OTP Request:', { mobileNumber: this.mobileNumber.trim() });
    // OTP API integration will be added here.
    this.otpRequested = true;
  }

  login(): void {
    if (this.loginMode === 'email') {
      if (!this.isValidEmail() || !this.password) {
        return;
      }

      const loginRequest = {
        method: 'EMAIL',
        username: this.username.trim(),
        password: this.password,
        role: this.role,
        rememberMe: this.rememberMe
      };

      console.log('Login Request:', loginRequest);
      // Spring Boot API integration will be added here.
      return;
    }

    if (!this.isValidMobile() || !this.otpRequested || !/^\d{6}$/.test(this.otp)) {
      return;
    }

    const loginRequest = {
      method: 'MOBILE_OTP',
      mobileNumber: this.mobileNumber.trim(),
      otp: this.otp,
      role: this.role
    };

    console.log('Login Request:', loginRequest);
  }

  isValidEmail(): boolean {
    return /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(this.username.trim());
  }

  isValidMobile(): boolean {
    return /^[6-9]\d{9}$/.test(this.mobileNumber.trim());
  }
}