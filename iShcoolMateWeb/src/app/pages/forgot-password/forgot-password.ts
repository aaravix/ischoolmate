import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

import { AuthService } from '../../dashboard/auth/auth.service';

@Component({
  selector: 'app-forgot-password',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './forgot-password.html',
  styleUrl: './forgot-password.css'
})
export class ForgotPassword {
  identifier = '';
  newPassword = '';
  confirmPassword = '';
  submitted = false;
  message = '';

  constructor(private readonly auth: AuthService) {}

  get isValidIdentifier(): boolean {
    const value = this.identifier.trim();
    return /^[6-9]\d{9}$/.test(value)
      || /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(value);
  }

  get isStrongPassword(): boolean {
    return /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/.test(this.newPassword);
  }

  resetPassword(): void {
    if (!this.isValidIdentifier || !this.isStrongPassword || this.newPassword !== this.confirmPassword) return;
    this.auth.resetPassword(this.identifier, this.newPassword);
    this.submitted = true;
    this.message = 'If an account matches that email or mobile number, its password has been updated in this browser.';
  }
}
