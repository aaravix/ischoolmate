import { Component, EventEmitter, Input, Output } from '@angular/core';

import { SchoolNotification, SchoolStudent, StudentAttendanceRecord } from '../auth/auth.service';

export interface AttendanceTableRow {
  student: SchoolStudent;
  attendanceRecords: StudentAttendanceRecord[];
  adminMessages: SchoolNotification[];
}

@Component({
  selector: 'app-attendance-table',
  standalone: true,
  templateUrl: './attendance-table.html'
})
export class AttendanceTable {
  @Input({ required: true }) rows: AttendanceTableRow[] = [];
  @Input({ required: true }) selectedDate = '';
  @Input({ required: true }) todayDate = '';
  @Input() canManageAttendance = false;
  @Input() draftStatuses: Record<string, StudentAttendanceRecord['status'] | null> = {};

  @Output() attendanceChange = new EventEmitter<{
    student: SchoolStudent;
    status: StudentAttendanceRecord['status'] | null;
  }>();

  attendanceStatus(row: AttendanceTableRow): StudentAttendanceRecord['status'] | undefined {
    if (Object.prototype.hasOwnProperty.call(this.draftStatuses, row.student.id)) {
      return this.draftStatuses[row.student.id] ?? undefined;
    }
    return row.attendanceRecords.find(record => record.date === this.selectedDate)?.status
      ?? (this.selectedDate === this.todayDate ? 'Present' : undefined);
  }

  attendancePercentage(row: AttendanceTableRow): number {
    const recordedDays = row.attendanceRecords.filter(record =>
      record.status === 'Present' || record.status === 'Absent' || record.status === 'Leave'
    );
    if (!recordedDays.length) return 0;

    const presentEquivalentDays = recordedDays.filter(record =>
      record.status === 'Present' || record.status === 'Leave'
    ).length;
    return Math.round((presentEquivalentDays / recordedDays.length) * 100);
  }

  attendanceCount(row: AttendanceTableRow, status: StudentAttendanceRecord['status']): number {
    return row.attendanceRecords.filter(record => record.status === status).length;
  }

  mark(row: AttendanceTableRow, status: StudentAttendanceRecord['status'] | null): void {
    this.attendanceChange.emit({ student: row.student, status });
  }

  setStatus(row: AttendanceTableRow, value: string): void {
    if (value === 'Present' || value === 'Absent' || value === 'Leave') {
      this.mark(row, value);
    } else if (value === '') {
      this.mark(row, null);
    }
  }
}
