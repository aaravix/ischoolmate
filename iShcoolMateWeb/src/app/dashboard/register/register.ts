import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { AuthService, CanonicalSchoolRole, SCHOOL_ROLE_CATALOG } from '../auth/auth.service';

@Component({
  selector: 'app-register-user',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class RegisterUser {
  private readonly auth = inject(AuthService);

  fullName = '';
  email = '';
  mobileNumber = '';
  accountRoles: CanonicalSchoolRole[] = ['STUDENT'];
  className = '';
  section = '';
  password = '';
  confirmPassword = '';
  feedback = '';
  success = false;

  get availableRoles() {
    const assignable = new Set(this.auth.getAssignableRoles());
    return SCHOOL_ROLE_CATALOG.filter(item => assignable.has(item.role));
  }

  toggleRole(role: CanonicalSchoolRole, selected: boolean): void {
    this.accountRoles = selected
      ? [...new Set([...this.accountRoles, role])]
      : this.accountRoles.filter(currentRole => currentRole !== role);
  }

  isValidEmail(): boolean {
    return /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(this.email.trim());
  }

  isValidMobile(): boolean {
    return /^[6-9]\d{9}$/.test(this.mobileNumber.trim());
  }

  get isStrongPassword(): boolean {
    return /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/.test(this.password);
  }

  passwordsMatch(): boolean {
    return this.password.length > 0 && this.password === this.confirmPassword;
  }

  register(): void {
    this.success = false;
    const result = this.auth.registerUser({
      name: this.fullName,
      email: this.email,
      mobile: this.mobileNumber,
      roles: this.accountRoles,
      password: this.password,
      className: this.className,
      section: this.section
    });

    if (result === 'duplicate') {
      this.feedback = 'An account already uses that email address or mobile number.';
      return;
    }
    if (result === 'unauthorized') {
      this.feedback = 'Your role is not permitted to create an account with this role.';
      return;
    }

    this.success = true;
    const assignedRoles = this.accountRoles.map(role =>
      SCHOOL_ROLE_CATALOG.find(item => item.role === role)?.label ?? role
    ).join(', ');
    this.feedback = `${assignedRoles} account created. They can now sign in with email and password or mobile and the local OTP.`;
    this.fullName = '';
    this.email = '';
    this.mobileNumber = '';
    this.accountRoles = ['STUDENT'];
    this.className = '';
    this.section = '';
    this.password = '';
    this.confirmPassword = '';
  }
}
