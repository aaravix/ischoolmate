import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { AuthService, SchoolAccount, SchoolRole, SchoolStudent } from '../auth/auth.service';

type LeaveTargetType = 'PRINCIPAL' | 'TEACHER' | 'STAFF' | 'STUDENT' | 'ME';

interface LeaveTargetTypeOption {
  value: LeaveTargetType;
  label: string;
}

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
  readonly isParent = this.auth.hasRole('GUARDIAN');
  readonly isStudent = this.auth.hasRole('STUDENT');
  readonly isAdmin = this.auth.hasRoleAccess('ADMINISTRATOR');
  readonly isSupervisor = this.auth.hasRole('ACADEMIC_SUPERVISOR')
    || this.auth.hasRole('SCHOOL_SUPERVISOR');
  readonly isTeacher = this.auth.hasRole('TEACHER') || this.auth.hasRole('CLASS_INCHARGE');
  selectedStudentId = this.isStudent ? this.user?.id ?? '' : '';
  activeStudentTab: 'details' | 'attendance' | 'assignments' | 'leave' = 'details';
  leaveTargetType: LeaveTargetType = this.isAdmin
    ? 'PRINCIPAL'
    : this.isSupervisor
      ? 'ME'
      : this.isParent || this.isTeacher
      ? 'STUDENT'
      : 'ME';
  leaveTargetId = this.user?.id ?? '';
  leaveTargetSearch = '';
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
  get leaveTargetTypes(): LeaveTargetTypeOption[] {
    if (this.isAdmin) {
      return [
        { value: 'PRINCIPAL', label: 'Principal' },
        { value: 'TEACHER', label: 'Teacher' },
        { value: 'STAFF', label: 'Staff' },
        { value: 'STUDENT', label: 'Student' },
        { value: 'ME', label: 'Myself' }
      ];
    }
    if (this.isSupervisor) {
      return [
        { value: 'TEACHER', label: 'Teacher' },
        { value: 'STAFF', label: 'Staff' },
        { value: 'STUDENT', label: 'Student' },
        { value: 'ME', label: 'Myself' }
      ];
    }
    if (this.isTeacher) {
      return [
        { value: 'STUDENT', label: 'Student' },
        { value: 'ME', label: 'Myself' }
      ];
    }
    return [];
  }
  get leaveTargetOptions(): SchoolAccount[] {
    if (this.leaveTargetType === 'ME') return this.user ? [this.user] : [];
    if (this.leaveTargetType === 'PRINCIPAL') {
      return this.auth.getEmployeeDirectory().filter(employee => employee.roles.includes('PRINCIPAL'));
    }
    if (this.leaveTargetType === 'TEACHER') {
      return this.auth.getEmployeeDirectory()
        .filter(employee => employee.roles.includes('TEACHER'));
    }
    if (this.leaveTargetType === 'STAFF') {
      return this.auth.getEmployeeDirectory()
        .filter(employee => employee.roles.includes('ACCOUNTANT'));
    }
    const activeStudentIds = new Set(
      this.auth.getStudentsForCurrentUser()
        .filter(student => student.status === 'Active')
        .map(student => student.id)
    );
    return this.auth.getStudentDirectory().filter(student => activeStudentIds.has(student.id));
  }
  get filteredLeaveTargetOptions(): SchoolAccount[] {
    const query = this.leaveTargetSearch.trim().toLowerCase();
    if (!query) return this.leaveTargetOptions;
    return this.leaveTargetOptions.filter(target =>
      `${target.name} ${target.mobile} ${target.email}`.toLowerCase().includes(query)
    );
  }
  get selectedLeaveTarget(): SchoolAccount | undefined {
    if (this.leaveTargetTypes.length) {
      return this.leaveTargetOptions.find(target => target.id === this.leaveTargetId);
    }
    if (this.isParent) {
      return this.auth.getStudentDirectory().find(target => target.id === this.selectedStudentId);
    }
    return this.user ?? undefined;
  }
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

  onLeaveTargetTypeChanged(): void {
    this.leaveTargetSearch = '';
    this.leaveTargetId = this.leaveTargetType === 'ME' || this.leaveTargetType === 'PRINCIPAL'
      ? this.user?.id ?? ''
      : '';
  }

  submitLeave(): void {
    const target = this.selectedLeaveTarget;
    const targetRole = this.leaveTargetRole(target);
    if (!target || !targetRole || !this.startDate || !this.endDate || !this.reason.trim() || this.endDate < this.startDate) {
      this.feedback = 'Choose a person, valid dates, and a reason before submitting.';
      return;
    }
    this.auth.submitLeave(
      target,
      targetRole,
      this.leaveTargetTypes.length ? this.leaveTargetType : this.isParent ? 'STUDENT' : 'ME',
      this.startDate,
      this.endDate,
      this.reason.trim()
    );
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
    const updated = this.auth.updateLeave(leave['id'] ?? '', approved ? 'Approved' : 'Rejected');
    this.feedback = updated
      ? `Leave application ${approved ? 'approved' : 'rejected'}.`
      : 'Your role is not permitted to update this leave application.';
  }

  studentName(id: string): string {
    return this.students.find(student => student.id === id)?.name ?? this.user?.name ?? id;
  }

  private leaveTargetRole(target: SchoolAccount | undefined): SchoolRole | undefined {
    if (!target) return undefined;
    if (this.leaveTargetType === 'PRINCIPAL') return 'PRINCIPAL';
    if (this.leaveTargetType === 'STAFF') return 'ACCOUNTANT';
    if (this.leaveTargetType === 'TEACHER' || this.leaveTargetType === 'STUDENT') {
      return this.leaveTargetType;
    }
    return target.roles.find(role => role !== 'GUARDIAN' && role !== 'PARENT');
  }
}
