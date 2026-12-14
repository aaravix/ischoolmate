import { TestBed } from '@angular/core/testing';

import { AuthService } from './auth.service';

describe('AuthService', () => {
  let auth: AuthService;

  beforeEach(() => {
    localStorage.clear();
    sessionStorage.clear();
    TestBed.configureTestingModule({});
    auth = TestBed.inject(AuthService);
  });

  it('authenticates with email and password or mobile and a one-time code', () => {
    expect(auth.login('sanjit.kushwaha@ischoolmate.test', 'School@123')).toBe(true);
    expect(auth.currentUser()?.roles).toContain('ADMIN');

    auth.logout();
    expect(auth.login('9000000005', 'School@123')).toBe(false);
    expect(auth.loginWithMobileOtp('9000000005', '000000')).toBe(false);
    expect(auth.loginWithMobileOtp('9000000005', '123456')).toBe(true);
    expect(auth.currentUser()?.name).toBe('Aarav Kushwaha');
  });

  it('rejects invalid credentials and limits a parent to linked active children', () => {
    expect(auth.login('parent@ischoolmate.test', 'wrong-password')).toBe(false);
    expect(auth.login('parent@ischoolmate.test', 'School@123')).toBe(true);
    expect(auth.getStudentsForCurrentUser().map(student => student.name)).toEqual([
      'Aarav Kushwaha',
      'Aayan Kushwaha',
      'Ayansh Kushwaha',
      'Vishal Kushwaha',
      'Navya Kushwaha'
    ]);
  });

  it('scopes leave records by role and selected applicant', () => {
    expect(auth.login('sanjit.kushwaha@ischoolmate.test', 'School@123')).toBe(true);
    expect(auth.registerUser({
      name: 'Leave Test Staff',
      email: 'leave.staff@ischoolmate.test',
      mobile: '9000000014',
      role: 'STAFF',
      password: 'Staff@123'
    })).toBe('success');

    const student = auth.getStudentDirectory().find(account => account.id === 'aarav')!;
    const supervisor = auth.getEmployeeDirectory().find(account => account.id === 'supervisor')!;
    const teacher = auth.getEmployeeDirectory().find(account => account.id === 'incharge')!;
    const staff = auth.getEmployeeDirectory().find(account => account.email === 'leave.staff@ischoolmate.test')!;
    const principal = auth.getEmployeeDirectory().find(account => account.id === 'admin')!;
    const date = '2026-12-15';
    auth.submitLeave(student, 'STUDENT', 'STUDENT', date, date, 'Student leave');
    auth.submitLeave(teacher, 'TEACHER', 'TEACHER', date, date, 'Teacher leave');
    auth.submitLeave(staff, 'STAFF', 'STAFF', date, date, 'Staff leave');
    auth.submitLeave(supervisor, 'SUPERVISOR', 'ME', date, date, 'Supervisor leave');
    auth.submitLeave(principal, 'ADMIN', 'PRINCIPAL', date, date, 'Principal leave');
    expect(auth.getLeaves()).toHaveLength(5);

    auth.logout();
    expect(auth.login('manish.kushwaha@ischoolmate.test', 'School@123')).toBe(true);
    expect(auth.getLeaves().map(leave => leave['targetId']).sort()).toEqual([
      'aarav',
      'incharge',
      staff.id,
      'supervisor'
    ].sort());

    auth.logout();
    expect(auth.login('manju.kumari@ischoolmate.test', 'School@123')).toBe(true);
    expect(auth.getLeaves().map(leave => leave['targetId']).sort()).toEqual(['aarav', 'incharge']);

    auth.logout();
    expect(auth.login('leave.staff@ischoolmate.test', 'Staff@123')).toBe(true);
    expect(auth.getLeaves().map(leave => leave['targetId'])).toEqual([staff.id]);
  });

  it('persists a password change in the current browser profile', () => {
    expect(auth.login('sanjit.kushwaha@ischoolmate.test', 'School@123')).toBe(true);
    expect(auth.changePassword('School@123', 'NewSchool@123')).toBe(true);
    auth.logout();
    expect(auth.login('sanjit.kushwaha@ischoolmate.test', 'School@123')).toBe(false);
    expect(auth.login('sanjit.kushwaha@ischoolmate.test', 'NewSchool@123')).toBe(true);
  });

  it('keeps the session in the current tab and clears it on logout', () => {
    localStorage.setItem('ischoolmate.session.v1', 'parent');
    expect(auth.login('sanjit.kushwaha@ischoolmate.test', 'School@123')).toBe(true);
    expect(localStorage.getItem('ischoolmate.session.v1')).toBeNull();
    expect(sessionStorage.getItem('ischoolmate.session.v1')).toBe('admin');

    auth.logout();
    expect(auth.currentUser()).toBeNull();
    expect(sessionStorage.getItem('ischoolmate.session.v1')).toBeNull();
  });

  it('restores the signed-in user from the current tab session', () => {
    expect(auth.login('sanjit.kushwaha@ischoolmate.test', 'School@123')).toBe(true);

    TestBed.resetTestingModule();
    TestBed.configureTestingModule({});
    const restoredAuth = TestBed.inject(AuthService);

    expect(restoredAuth.currentUser()?.id).toBe('admin');
  });

  it('lets an administrator create student and staff accounts that appear in directories', () => {
    expect(auth.login('sanjit.kushwaha@ischoolmate.test', 'School@123')).toBe(true);
    expect(auth.registerUser({
      name: 'New Student',
      email: 'new.student@ischoolmate.test',
      mobile: '9000000011',
      role: 'STUDENT',
      password: 'Student@123',
      className: 'Class 1',
      section: 'B'
    })).toBe('success');
    expect(auth.registerUser({
      name: 'New Teacher',
      email: 'new.teacher@ischoolmate.test',
      mobile: '9000000012',
      role: 'TEACHER',
      password: 'Teacher@123'
    })).toBe('success');
    expect(auth.registerUser({
      name: 'Duplicate Student',
      email: 'new.student@ischoolmate.test',
      mobile: '9000000013',
      role: 'STUDENT',
      password: 'Student@123'
    })).toBe('duplicate');
    expect(auth.getStudentsForCurrentUser().some(student => student.name === 'New Student')).toBe(true);
    expect(auth.getEmployeeDirectory().some(employee => employee.name === 'New Teacher')).toBe(true);
    auth.logout();
    expect(auth.login('parent@ischoolmate.test', 'School@123')).toBe(true);
    expect(auth.getStudentsForCurrentUser().some(student => student.name === 'New Student')).toBe(false);
  });

  it('lets administrators record and update employee attendance only once per day', () => {
    expect(auth.login('sanjit.kushwaha@ischoolmate.test', 'School@123')).toBe(true);
    expect(auth.markEmployeeAttendance('supervisor', 'Present')).toBe(true);
    expect(auth.markEmployeeAttendance('supervisor', 'Absent')).toBe(true);
    expect(auth.getEmployeeAttendance('supervisor')).toHaveLength(1);
    expect(auth.getEmployeeAttendance('supervisor')[0].status).toBe('Absent');

    auth.logout();
    expect(auth.login('manish.kushwaha@ischoolmate.test', 'School@123')).toBe(true);
    expect(auth.markEmployeeAttendance('incharge', 'Present')).toBe(false);
  });
});
