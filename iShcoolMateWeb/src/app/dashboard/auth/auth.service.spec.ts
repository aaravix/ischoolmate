import { TestBed } from '@angular/core/testing';

import { AuthService } from './auth.service';
import { canAssignSchoolRole, hasRoleAccess, normalizeSchoolRole } from './role-access';

describe('AuthService', () => {
  let auth: AuthService;

  beforeEach(() => {
    localStorage.clear();
    sessionStorage.clear();
    TestBed.configureTestingModule({});
    auth = TestBed.inject(AuthService);
  });

  it('applies the ordered role inheritance and keeps legacy role mappings', () => {
    expect(hasRoleAccess(['PRINCIPAL'], 'TEACHER')).toBe(true);
    expect(hasRoleAccess(['PRINCIPAL'], 'SCHOOL_ADMIN')).toBe(false);
    expect(hasRoleAccess(['SCHOOL_ADMIN'], 'PRINCIPAL')).toBe(true);
    expect(hasRoleAccess(['ACCOUNTANT'], 'STUDENT')).toBe(true);
    expect(hasRoleAccess(['STUDENT'], 'ACCOUNTANT')).toBe(false);
    expect(normalizeSchoolRole('ADMIN')).toBe('SCHOOL_ADMIN');
    expect(normalizeSchoolRole('SUPERVISOR')).toBe('SCHOOL_SUPERVISOR');
    expect(canAssignSchoolRole(['SCHOOL_ADMIN'], 'PRINCIPAL')).toBe(true);
    expect(canAssignSchoolRole(['SCHOOL_ADMIN'], 'SCHOOL_ADMIN')).toBe(false);
    expect(canAssignSchoolRole(['ACCOUNTANT'], 'STUDENT')).toBe(true);
    expect(canAssignSchoolRole(['ACCOUNTANT'], 'TEACHER')).toBe(false);
    expect(canAssignSchoolRole(['SUPER_ADMIN'], 'SUPER_ADMIN')).toBe(true);
  });

  it('normalizes roles from accounts saved before the hierarchy update', () => {
    localStorage.setItem('ischoolmate.accounts.v1', JSON.stringify([{
      id: 'legacy-admin',
      name: 'Legacy Admin',
      email: 'legacy.admin@ischoolmate.test',
      mobile: '9000000017',
      roles: ['ADMIN']
    }]));
    localStorage.setItem('ischoolmate.passwords.v1', JSON.stringify({ 'legacy-admin': 'Legacy@123' }));

    expect(auth.login('legacy.admin@ischoolmate.test', 'Legacy@123')).toBe(true);
    expect(auth.currentUser()?.roles).toEqual(['SCHOOL_ADMIN']);
  });

  it('authenticates with email and password or mobile and a one-time code', () => {
    expect(auth.login('sanjit.kushwaha@ischoolmate.test', 'School@123')).toBe(true);
    expect(auth.currentUser()?.roles).toContain('SUPER_ADMIN');
    expect(auth.hasRoleAccess('ADMINISTRATOR')).toBe(true);

    auth.logout();
    expect(auth.login('9000000005', 'School@123')).toBe(false);
    expect(auth.loginWithMobileOtp('9000000005', '000000')).toBe(false);
    expect(auth.loginWithMobileOtp('9000000005', '123456')).toBe(true);
    expect(auth.currentUser()?.name).toBe('Aarav Kushwaha');
  });

  it('stores emergency contact details for teacher and staff directory records', () => {
    expect(auth.login('sanjit.kushwaha@ischoolmate.test', 'School@123')).toBe(true);
    expect(auth.registerUser({
      name: 'Emergency Contact Teacher',
      email: 'emergency.teacher@ischoolmate.test',
      mobile: '9000000018',
      role: 'TEACHER',
      password: 'Teacher@123',
      address: '12 School Lane, Springfield',
      emergencyContactName: 'Parent Contact',
      emergencyContactRelationship: 'Parent',
      emergencyContactMobile: '9000000019',
      emergencyContactEmail: 'parent.contact@ischoolmate.test'
    })).toBe('success');

    const employee = auth.getEmployeeDirectory()
      .find(account => account.email === 'emergency.teacher@ischoolmate.test');
    expect(employee).toMatchObject({
      address: '12 School Lane, Springfield',
      emergencyContactName: 'Parent Contact',
      emergencyContactRelationship: 'Parent',
      emergencyContactMobile: '9000000019',
      emergencyContactEmail: 'parent.contact@ischoolmate.test'
    });
  });

  it('stores address and parent contact details on a registered student record', () => {
    expect(auth.login('sanjit.kushwaha@ischoolmate.test', 'School@123')).toBe(true);
    expect(auth.registerUser({
      name: 'Address Test Student',
      email: 'address.student@ischoolmate.test',
      mobile: '9000000016',
      role: 'STUDENT',
      password: 'Student@123',
      address: '34 Main Street, Springfield',
      fatherName: 'Father Test',
      motherName: 'Mother Test',
      parentEmail: 'parents@student.test',
      parentMobile: '9000000020'
    })).toBe('success');

    auth.logout();
    expect(auth.login('address.student@ischoolmate.test', 'Student@123')).toBe(true);
    expect(auth.getStudentsForCurrentUser()[0]).toMatchObject({
      address: '34 Main Street, Springfield',
      fatherName: 'Father Test',
      motherName: 'Mother Test',
      parentEmail: 'parents@student.test',
      parentMobile: '9000000020'
    });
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
    const allLeaves = auth.getLeaves();
    expect(allLeaves).toHaveLength(5);
    const principalLeaveId = allLeaves.find(leave => leave['targetId'] === 'admin')!['id'];

    auth.logout();
    expect(auth.login('manish.kushwaha@ischoolmate.test', 'School@123')).toBe(true);
    expect(auth.getLeaves().map(leave => leave['targetId']).sort()).toEqual([
      'aarav',
      'incharge',
      staff.id,
      'supervisor'
    ].sort());
    const visibleStudentLeave = auth.getLeaves().find(leave => leave['targetId'] === 'aarav')!;
    expect(auth.updateLeave(visibleStudentLeave['id'], 'Approved')).toBe(true);
    expect(auth.updateLeave(principalLeaveId, 'Approved')).toBe(false);

    auth.logout();
    expect(auth.login('manju.kumari@ischoolmate.test', 'School@123')).toBe(true);
    expect(auth.getLeaves().map(leave => leave['targetId']).sort()).toEqual(['aarav', 'incharge']);

    auth.logout();
    expect(auth.login('leave.staff@ischoolmate.test', 'Staff@123')).toBe(true);
    expect(auth.getLeaves().map(leave => leave['targetId']).sort()).toEqual([staff.id, 'aarav'].sort());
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
      roles: ['TEACHER', 'CLASS_INCHARGE'],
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
    expect(auth.getEmployeeDirectory().find(employee => employee.name === 'New Teacher')?.roles)
      .toEqual(['TEACHER', 'CLASS_INCHARGE']);
    expect(auth.registerUser({
      name: 'New Accountant',
      email: 'new.accountant@ischoolmate.test',
      mobile: '9000000015',
      role: 'ACCOUNTANT',
      password: 'Accountant@123'
    })).toBe('success');
    auth.logout();
    expect(auth.login('new.accountant@ischoolmate.test', 'Accountant@123')).toBe(true);
    expect(auth.getStudentsForCurrentUser()).toHaveLength(8);
    auth.logout();
    expect(auth.login('parent@ischoolmate.test', 'School@123')).toBe(true);
    expect(auth.getStudentsForCurrentUser().some(student => student.name === 'New Student')).toBe(false);
  });

  it('lets supervisors and higher roles record and update employee attendance only once per day', () => {
    expect(auth.login('sanjit.kushwaha@ischoolmate.test', 'School@123')).toBe(true);
    expect(auth.markEmployeeAttendance('supervisor', 'Present')).toBe(true);
    expect(auth.markEmployeeAttendance('supervisor', 'Absent')).toBe(true);
    expect(auth.getEmployeeAttendance('supervisor')).toHaveLength(1);
    expect(auth.getEmployeeAttendance('supervisor')[0].status).toBe('Absent');

    auth.logout();
    expect(auth.login('manish.kushwaha@ischoolmate.test', 'School@123')).toBe(true);
    expect(auth.markEmployeeAttendance('incharge', 'Present')).toBe(true);

    auth.logout();
    expect(auth.login('manju.kumari@ischoolmate.test', 'School@123')).toBe(true);
    expect(auth.markEmployeeAttendance('supervisor', 'Present')).toBe(false);
    expect(auth.resetPassword('sanjit.kushwaha@ischoolmate.test', 'NewAdmin@123')).toBe(false);
  });

  it('lets teachers mark and update active student attendance for today or past dates', () => {
    expect(auth.login('manju.kumari@ischoolmate.test', 'School@123')).toBe(true);
    expect(auth.getStudentsForAttendance().some(student => student.id === 'JDKS101')).toBe(true);
    expect(auth.markStudentAttendance('JDKS101', '2026-12-14', 'Present')).toBe(true);
    expect(auth.markStudentAttendance('JDKS101', '2026-12-14', 'Absent')).toBe(true);
    expect(auth.getStudentAttendanceRecords('JDKS101')).toEqual([
      expect.objectContaining({ studentId: 'JDKS101', date: '2026-12-14', status: 'Absent' })
    ]);
    expect(auth.markStudentAttendance('JDKS101', '2027-01-01', 'Present')).toBe(false);
    expect(auth.markStudentAttendance('unknown-student', '2026-12-14', 'Present')).toBe(false);
  });

  it('lets administrators send a message for one active student', () => {
    expect(auth.login('sanjit.kushwaha@ischoolmate.test', 'School@123')).toBe(true);
    expect(auth.sendStudentAdminMessage('JDKS101', 'Please meet the principal after class.')).toBe(true);
    expect(auth.getStudentAdminMessages('JDKS101')[0]).toMatchObject({
      recipientId: 'JDKS101',
      title: 'Administration message',
      message: 'Please meet the principal after class.'
    });
    expect(auth.sendStudentAdminMessage('JDKS101', '   ')).toBe(false);

    auth.logout();
    expect(auth.login('manju.kumari@ischoolmate.test', 'School@123')).toBe(true);
    expect(auth.getStudentAdminMessages('JDKS101')[0].message).toBe('Please meet the principal after class.');
  });

  it('rejects account creation and password resets without management access', () => {
    expect(auth.login('aarav.kushwaha@ischoolmate.test', 'School@123')).toBe(true);
    expect(auth.registerUser({
      name: 'Unauthorized User',
      email: 'unauthorized@ischoolmate.test',
      mobile: '9000000016',
      role: 'TEACHER',
      password: 'Teacher@123'
    })).toBe('unauthorized');
    expect(auth.resetPassword('parent@ischoolmate.test', 'NewPassword@123')).toBe(false);
  });
});
