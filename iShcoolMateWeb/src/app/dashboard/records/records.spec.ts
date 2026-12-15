import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';

import { AuthService } from '../auth/auth.service';
import { Records } from './records';

describe('Records leave applicant search', () => {
  let auth: AuthService;

  beforeEach(async () => {
    localStorage.clear();
    sessionStorage.clear();
    await TestBed.configureTestingModule({
      imports: [Records],
      providers: [provideRouter([{ path: 'dashboard/students', component: Records }])]
    }).compileComponents();
    auth = TestBed.inject(AuthService);
  });

  it('offers admin applicant types and searches teachers by email and mobile', () => {
    expect(auth.login('sanjit.kushwaha@ischoolmate.test', 'School@123')).toBe(true);
    const fixture = TestBed.createComponent(Records);
    const records = fixture.componentInstance;

    expect(records.leaveTargetTypes.map(option => option.value)).toEqual([
      'PRINCIPAL',
      'TEACHER',
      'STAFF',
      'STUDENT',
      'ME'
    ]);

    records.leaveTargetType = 'TEACHER';
    records.onLeaveTargetTypeChanged();
    records.leaveTargetSearch = 'manju.kumari@ischoolmate.test';
    expect(records.filteredLeaveTargetOptions.map(target => target.id)).toEqual(['incharge']);

    records.leaveTargetSearch = '9000000002';
    expect(records.filteredLeaveTargetOptions.map(target => target.id)).toEqual(['supervisor']);
  });

  it('limits supervisor applicant types to teachers, staff, students, and self', () => {
    expect(auth.login('manish.kushwaha@ischoolmate.test', 'School@123')).toBe(true);
    const fixture = TestBed.createComponent(Records);

    expect(fixture.componentInstance.leaveTargetTypes.map(option => option.value)).toEqual([
      'TEACHER',
      'STAFF',
      'STUDENT',
      'ME'
    ]);
  });

  it('keeps the full student list visible after selecting a student', async () => {
    expect(auth.login('sanjit.kushwaha@ischoolmate.test', 'School@123')).toBe(true);
    await TestBed.inject(Router).navigateByUrl('/dashboard/students');
    const records = TestBed.createComponent(Records).componentInstance;
    const studentCount = records.students.length;

    records.selectStudent(records.students[1]);

    expect(records.visibleStudents).toHaveLength(studentCount);
    expect(records.selectedStudent?.id).toBe(records.students[1].id);
  });
});
