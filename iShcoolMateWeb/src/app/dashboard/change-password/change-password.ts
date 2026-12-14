import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { AuthService } from '../auth/auth.service';

@Component({
  selector: 'app-change-password',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './change-password.html'
})
export class ChangePassword {
  private readonly auth = inject(AuthService);
  currentPassword = '';
  newPassword = '';
  confirmPassword = '';
  feedback = '';
  success = false;

  get isStrongPassword(): boolean {
    return /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/.test(this.newPassword);
  }

  change(): void {
    this.success = false;
    if (!this.isStrongPassword) {
      this.feedback = 'Use at least 8 characters with uppercase, lowercase, a number, and a symbol.';
      return;
    }
    if (this.newPassword !== this.confirmPassword) {
      this.feedback = 'The new password and confirmation do not match.';
      return;
    }
    const changed = this.auth.changePassword(this.currentPassword, this.newPassword);
    this.success = changed;
    this.feedback = changed ? 'Password updated for this browser.' : 'The current password is incorrect.';
    if (changed) {
      this.currentPassword = '';
      this.newPassword = '';
      this.confirmPassword = '';
    }
  }
}
