import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { AuthService } from '../auth/auth.service';
import { Records } from './records';

describe('Records leave applicant search', () => {
  let auth: AuthService;

  beforeEach(async () => {
    localStorage.clear();
    sessionStorage.clear();
    await TestBed.configureTestingModule({
      imports: [Records],
      providers: [provideRouter([])]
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
});
