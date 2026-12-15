import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { AuthService } from '../auth/auth.service';

@Component({
  selector: 'app-student-registration',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './student-registration.html',
  styleUrl: './register.css'
})
export class StudentRegistration {
  private readonly auth = inject(AuthService);

  fullName = '';
  email = '';
  mobileNumber = '';
  address = '';
  fatherName = '';
  motherName = '';
  parentEmail = '';
  parentMobile = '';
  className = '';
  section = '';
  password = '';
  confirmPassword = '';
  feedback = '';
  success = false;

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
      roles: ['STUDENT'],
      password: this.password,
      className: this.className,
      section: this.section,
      address: this.address,
      fatherName: this.fatherName,
      motherName: this.motherName,
      parentEmail: this.parentEmail,
      parentMobile: this.parentMobile
    });

    if (result !== 'success') {
      this.feedback = result === 'duplicate'
        ? 'An account already uses that email address or mobile number.'
        : 'Your role is not permitted to create a student account.';
      return;
    }

    this.success = true;
    this.feedback = 'Student account created. They can now sign in with email and password or mobile and the local OTP.';
    this.fullName = '';
    this.email = '';
    this.mobileNumber = '';
    this.address = '';
    this.fatherName = '';
    this.motherName = '';
    this.parentEmail = '';
    this.parentMobile = '';
    this.className = '';
    this.section = '';
    this.password = '';
    this.confirmPassword = '';
  }
}
