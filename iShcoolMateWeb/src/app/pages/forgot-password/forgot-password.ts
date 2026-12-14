
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-forgot-password',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './forgot-password.html',
  styleUrl: './forgot-password.css'
})
export class ForgotPassword {

  username: string = '';
  submitted: boolean = false;

  isValidUsername(): boolean {
    const value = this.username.trim();

    const mobilePattern = /^[6-9]\d{9}$/;

    const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    return mobilePattern.test(value) || emailPattern.test(value);
  }

  resetPassword() {
    if (!this.username.trim()) {
      return;
    }

    this.submitted = true;

    // TODO: Call Spring Boot API to send reset link
    console.log('Reset password requested for:', this.username);
  }
}