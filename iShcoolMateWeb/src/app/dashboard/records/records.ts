import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { AuthService, SchoolStudent } from '../auth/auth.service';

@Component({
  selector: 'app-records',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './records.html',
  styleUrl: './records.css'
})
export class Records {
  readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  readonly students = this.auth.getStudentsForCurrentUser();
  readonly user = this.auth.currentUser();
  readonly isParent = this.user?.roles.includes('PARENT') ?? false;
  readonly isStudent = this.user?.roles.includes('STUDENT') ?? false;
  readonly isAdmin = this.user?.roles.includes('ADMIN') ?? false;
  selectedStudentId = this.isStudent ? this.user?.id ?? '' : '';
  activeStudentTab: 'details' | 'attendance' | 'assignments' | 'leave' = 'details';
  startDate = '';
  endDate = '';
  reason = '';
  recipient = 'Principal';
  message = '';
  feedback = '';

  get section(): string { return this.router.url.split('/').pop() ?? ''; }
  get visibleStudents(): SchoolStudent[] {
    if (this.selectedStudentId) {
      return this.students.filter(student => student.id === this.selectedStudentId);
    }
    if (this.section === 'students') return this.students;
    return this.students.filter(student => student.status === 'Active');
  }
  get selectedStudent(): SchoolStudent | undefined {
    return this.students.find(student => student.id === this.selectedStudentId) ?? this.visibleStudents[0];
  }
  get leaves(): Array<Record<string, string>> { return this.auth.getLeaves(); }
  get messages(): Array<Record<string, string>> { return this.auth.getMessages(); }
  get selectedStudentLeaves(): Array<Record<string, string>> {
    const studentId = this.selectedStudent?.id;
    return this.leaves.filter(leave => leave['studentId'] === studentId);
  }

  selectStudent(student: SchoolStudent): void {
    this.selectedStudentId = student.id;
    this.activeStudentTab = 'details';
  }

  openStudentTab(tab: 'details' | 'attendance' | 'assignments' | 'leave'): void {
    this.activeStudentTab = tab;
  }

  submitLeave(): void {
    const student = this.isParent ? this.selectedStudentId : this.user?.id ?? this.selectedStudentId;
    if (!student || !this.startDate || !this.endDate || !this.reason.trim() || this.endDate < this.startDate) {
      this.feedback = 'Select a student, valid dates, and a reason before submitting.';
      return;
    }
    this.auth.submitLeave(student, this.startDate, this.endDate, this.reason.trim());
    this.reason = '';
    this.feedback = 'Leave application submitted for review.';
  }

  sendMessage(): void {
    if (!this.message.trim()) {
      this.feedback = 'Enter a message before sending.';
      return;
    }
    this.auth.sendMessage(this.recipient, this.message.trim());
    this.message = '';
    this.feedback = `Your message to the ${this.recipient.toLowerCase()} has been saved.`;
  }

  updateLeave(leave: Record<string, string>, approved: boolean): void {
    this.auth.updateLeave(leave['id'] ?? '', approved ? 'Approved' : 'Rejected');
    this.feedback = `Leave application ${approved ? 'approved' : 'rejected'}.`;
  }

  studentName(id: string): string {
    return this.students.find(student => student.id === id)?.name ?? this.user?.name ?? id;
  }

  canViewLeave(leave: Record<string, string>): boolean {
    return this.isAdmin
      || leave['submittedBy'] === this.user?.id
      || (this.isParent && this.students.some(student => student.id === leave['studentId']));
  }
}
