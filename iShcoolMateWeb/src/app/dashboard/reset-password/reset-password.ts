import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { AuthService } from '../auth/auth.service';

@Component({
  selector: 'app-reset-password',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './reset-password.html'
})
export class ResetPassword {
  private readonly auth = inject(AuthService);
  identifier = '';
  password = '';
  confirmation = '';
  feedback = '';
  success = false;

  get isStrongPassword(): boolean {
    return /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/.test(this.password);
  }

  reset(): void {
    this.success = false;
    if (!this.isStrongPassword || this.password !== this.confirmation) {
      this.feedback = this.password !== this.confirmation
        ? 'The passwords do not match.'
        : 'Use at least 8 characters with uppercase, lowercase, a number, and a symbol.';
      return;
    }

    this.success = this.auth.resetPassword(this.identifier, this.password);
    this.feedback = this.success
      ? 'The account password has been reset in this browser.'
      : 'No account matches, or your role is not permitted to reset its password.';
    if (this.success) {
      this.identifier = '';
      this.password = '';
      this.confirmation = '';
    }
  }
}
