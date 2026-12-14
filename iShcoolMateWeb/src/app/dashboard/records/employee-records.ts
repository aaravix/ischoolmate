import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

import { AuthService, EmployeeAttendance, SchoolEmployee, getSchoolRoleLabel } from '../auth/auth.service';

@Component({
  selector: 'app-employee-records',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './employee-records.html',
  styleUrl: './employee-records.css'
})
export class EmployeeRecords {
  readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  selectedEmployeeId = '';
  activeTab: 'details' | 'attendance' | 'leave' = 'details';
  feedback = '';

  get isStaffModule(): boolean {
    return this.router.url.split('?')[0].endsWith('/staff');
  }

  get employees(): SchoolEmployee[] {
    const role = this.isStaffModule ? 'ACCOUNTANT' : 'TEACHER';
    return this.auth.getEmployeeDirectory().filter(employee => employee.roles.includes(role));
  }

  get canManageAttendance(): boolean {
    return this.auth.hasRoleAccess('SCHOOL_SUPERVISOR');
  }

  get canCreateAccounts(): boolean {
    return this.auth.hasRoleAccess('ADMINISTRATOR');
  }

  roleLabels(roles: SchoolEmployee['roles']): string {
    return roles.map(getSchoolRoleLabel).join(' · ');
  }

  get selectedEmployee(): SchoolEmployee | undefined {
    return this.employees.find(employee => employee.id === this.selectedEmployeeId) ?? this.employees[0];
  }

  get attendanceRecords(): EmployeeAttendance[] {
    return this.selectedEmployee
      ? this.auth.getEmployeeAttendance(this.selectedEmployee.id)
      : [];
  }

  get selectedEmployeeLeaves(): Array<Record<string, string>> {
    const employeeId = this.selectedEmployee?.id;
    return this.auth.getLeaves().filter(leave => leave['studentId'] === employeeId);
  }

  get todayDate(): string {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
  }

  get todayAttendance(): EmployeeAttendance | undefined {
    return this.attendanceRecords.find(record => record.date === this.todayDate);
  }

  selectEmployee(employee: SchoolEmployee): void {
    this.selectedEmployeeId = employee.id;
    this.activeTab = 'details';
    this.feedback = '';
  }

  setTab(tab: 'details' | 'attendance' | 'leave'): void {
    this.activeTab = tab;
    this.feedback = '';
  }

  markAttendance(status: EmployeeAttendance['status']): void {
    const employee = this.selectedEmployee;
    if (!employee) return;
    const saved = this.auth.markEmployeeAttendance(employee.id, status);
    this.feedback = saved
      ? `${employee.name} marked ${status.toLowerCase()} for today.`
      : 'Attendance could not be updated for this account.';
  }

  updateLeave(leave: Record<string, string>, approved: boolean): void {
    const updated = this.auth.updateLeave(leave['id'] ?? '', approved ? 'Approved' : 'Rejected');
    this.feedback = updated
      ? `Leave application ${approved ? 'approved' : 'rejected'}.`
      : 'Your role is not permitted to update this leave application.';
  }
}
