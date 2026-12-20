import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

import { AuthService, SchoolStudent } from '../auth/auth.service';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './admin-dashboard.html'
})
export class AdminDashboard {
  private readonly auth = inject(AuthService);
  message = '';
  selectedMessageStudentId = '';
  studentAdminMessage = '';

  get students(): SchoolStudent[] { return this.auth.getStudentsForCurrentUser(); }
  get activeStudents(): SchoolStudent[] { return this.students.filter(student => student.status === 'Active'); }
  get pendingStudents(): SchoolStudent[] { return this.students.filter(student => student.status === 'Pending admission'); }
  get teacherCount(): number {
    return this.auth.getEmployeeDirectory().filter(employee => employee.roles.includes('TEACHER')).length;
  }

  updateAdmission(student: SchoolStudent, approved: boolean): void {
    const updated = this.auth.updateAdmission(student.id, approved ? 'Active' : 'Pending admission');
    this.message = updated
      ? `${student.name} admission marked ${approved ? 'approved' : 'pending'}.`
      : 'Your role is not permitted to update admission status.';
  }

  sendStudentMessage(): void {
    const sent = this.auth.sendStudentAdminMessage(this.selectedMessageStudentId, this.studentAdminMessage);
    this.message = sent
      ? 'Administration message sent to the student.'
      : 'Select an active student and enter a message.';
    if (sent) this.studentAdminMessage = '';
  }
}
