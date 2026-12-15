import { Component, inject, Input, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { AuthService } from '../auth/auth.service';

@Component({
  selector: 'app-employee-registration',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './employee-registration.html',
  styleUrl: './register.css'
})
export class EmployeeRegistration implements OnInit {
  private readonly auth = inject(AuthService);

  @Input({ required: true }) initialRole!: 'TEACHER' | 'ACCOUNTANT';
  role: 'TEACHER' | 'ACCOUNTANT' = 'TEACHER';

  fullName = '';
  email = '';
  mobileNumber = '';
  address = '';
  emergencyContactName = '';
  emergencyContactRelationship = '';
  emergencyContactMobile = '';
  emergencyContactEmail = '';
  password = '';
  confirmPassword = '';
  feedback = '';
  success = false;

  get availableEmployeeRoles(): Array<{ role: 'TEACHER' | 'ACCOUNTANT'; label: string }> {
    const assignable = new Set(this.auth.getAssignableRoles());
    const options: Array<{ role: 'TEACHER' | 'ACCOUNTANT'; label: string }> = [
      { role: 'TEACHER', label: 'Teacher' },
      { role: 'ACCOUNTANT', label: 'Staff' }
    ];
    return options.filter(option => assignable.has(option.role));
  }

  ngOnInit(): void {
    this.role = this.availableEmployeeRoles.some(option => option.role === this.initialRole)
      ? this.initialRole
      : this.availableEmployeeRoles[0]?.role ?? this.initialRole;
  }

  get accountRoleLabel(): string {
    return this.role === 'ACCOUNTANT' ? 'Staff' : 'Teacher';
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
      roles: [this.role],
      password: this.password,
      address: this.address,
      emergencyContactName: this.emergencyContactName,
      emergencyContactRelationship: this.emergencyContactRelationship,
      emergencyContactMobile: this.emergencyContactMobile,
      emergencyContactEmail: this.emergencyContactEmail
    });

    if (result !== 'success') {
      this.feedback = result === 'duplicate'
        ? 'An account already uses that email address or mobile number.'
        : `Your role is not permitted to create a ${this.accountRoleLabel.toLowerCase()} account.`;
      return;
    }

    this.success = true;
    this.feedback = `${this.accountRoleLabel} account created. They can now sign in with email and password or mobile and the local OTP.`;
    this.fullName = '';
    this.email = '';
    this.mobileNumber = '';
    this.address = '';
    this.emergencyContactName = '';
    this.emergencyContactRelationship = '';
    this.emergencyContactMobile = '';
    this.emergencyContactEmail = '';
    this.password = '';
    this.confirmPassword = '';
  }
}
