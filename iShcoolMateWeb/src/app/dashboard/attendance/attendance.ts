import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { AuthService, SchoolStudent, StudentAttendanceRecord } from '../auth/auth.service';
import { AttendanceTable, AttendanceTableRow } from './attendance-table';

@Component({
  selector: 'app-attendance-page',
  standalone: true,
  imports: [FormsModule, AttendanceTable],
  templateUrl: './attendance.html'
})
export class AttendancePage {
  readonly auth = inject(AuthService);
  readonly canManageAttendance = this.auth.hasRoleAccess('TEACHER');
  readonly todayDate = this.localDate();
  selectedClass = '';
  selectedSection = '';
  selectedDate = this.todayDate;
  private lastAllowedDate = this.todayDate;
  feedback = '';
  draftStatuses: Record<string, StudentAttendanceRecord['status'] | null> = {};
  private readonly attendanceByDay = new Map<string, StudentAttendanceRecord>();
  private readonly submittedDays = new Set<string>();

  constructor() {
    this.selectedClass = this.classOptions[0] ?? '';
    this.selectedSection = this.sectionOptions[0] ?? '';
  }

  get students(): SchoolStudent[] {
    return this.auth.getStudentsForAttendance();
  }

  get classOptions(): string[] {
    return [...new Set(this.students.map(student => student.className))]
      .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
  }

  get sectionOptions(): string[] {
    return [...new Set(this.students
      .filter(student => student.className === this.selectedClass)
      .map(student => student.section))]
      .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
  }

  get visibleStudents(): SchoolStudent[] {
    return this.students.filter(student =>
      student.className === this.selectedClass && student.section === this.selectedSection
    );
  }

  get attendanceRows(): AttendanceTableRow[] {
    return this.visibleStudents.map(student => ({
      student,
      attendanceRecords: [...this.attendanceByDay.values()]
        .filter(record => record.studentId === student.id)
        .sort((a, b) => b.date.localeCompare(a.date)),
      adminMessages: this.auth.getStudentAdminMessages(student.id)
    }));
  }

  onClassChanged(): void {
    this.selectedSection = this.sectionOptions[0] ?? '';
    this.resetDraft();
  }

  onSectionChanged(): void {
    this.resetDraft();
  }

  onDateChanged(): void {
    if (this.isSunday(this.selectedDate)) {
      this.selectedDate = this.lastAllowedDate;
      this.resetDraft();
      this.feedback = 'Attendance cannot be marked on Sunday. Choose another date.';
      return;
    }
    this.lastAllowedDate = this.selectedDate;
    this.resetDraft();
  }

  setDraftStatus(student: SchoolStudent, status: StudentAttendanceRecord['status'] | null): void {
    this.draftStatuses = { ...this.draftStatuses, [student.id]: status };
    this.feedback = '';
  }

  get isSubmitted(): boolean {
    return this.submittedDays.has(this.submittedDayKey());
  }

  get canSaveAttendance(): boolean {
    return this.visibleStudents.length > 0 && this.visibleStudents.every(student =>
      this.currentStatus(student) != null || this.hasDraft(student)
    );
  }

  get actionLabel(): string {
    return this.selectedDate < this.todayDate || this.isSubmitted
      ? 'Update'
      : 'Submit';
  }

  submitAttendance(): void {
    if (!this.canSaveAttendance) {
      this.feedback = 'Select an attendance status for every student before continuing.';
      return;
    }

    const isUpdate = this.selectedDate < this.todayDate || this.isSubmitted;
    if (!isUpdate && typeof window !== 'undefined' && !window.confirm(
      `Submit attendance for Class ${this.selectedClass}, Section ${this.selectedSection} on ${this.selectedDate}? You can update it later.`
    )) return;

    for (const student of this.visibleStudents) {
      const key = this.attendanceKey(student.id, this.selectedDate);
      const status = this.currentStatus(student);
      if (status == null) {
        this.attendanceByDay.delete(key);
      } else {
        this.attendanceByDay.set(key, {
          id: key,
          studentId: student.id,
          date: this.selectedDate,
          status,
          markedBy: this.auth.currentUser()?.id ?? ''
        });
      }
    }
    this.submittedDays.add(this.submittedDayKey());
    this.feedback = `Attendance ${isUpdate ? 'updated' : 'submitted'} for Class ${this.selectedClass}, Section ${this.selectedSection}.`;
    this.draftStatuses = {};
  }

  private currentStatus(student: SchoolStudent): StudentAttendanceRecord['status'] | null | undefined {
    if (this.hasDraft(student)) return this.draftStatuses[student.id];
    return this.attendanceByDay.get(this.attendanceKey(student.id, this.selectedDate))?.status
      ?? (this.selectedDate === this.todayDate ? 'Present' : undefined);
  }

  private hasDraft(student: SchoolStudent): boolean {
    return Object.prototype.hasOwnProperty.call(this.draftStatuses, student.id);
  }

  private attendanceKey(studentId: string, date: string): string {
    return `${date}:${studentId}`;
  }

  private submittedDayKey(): string {
    return `${this.selectedClass}:${this.selectedSection}:${this.selectedDate}`;
  }

  private isSunday(date: string): boolean {
    const [year, month, day] = date.split('-').map(Number);
    return Number.isInteger(year) && Number.isInteger(month) && Number.isInteger(day)
      && new Date(Date.UTC(year, month - 1, day)).getUTCDay() === 0;
  }

  private resetDraft(): void {
    this.draftStatuses = {};
    this.feedback = '';
  }

  adminMessages(studentId: string) {
    return this.auth.getStudentAdminMessages(studentId);
  }

  private localDate(): string {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
  }
}
