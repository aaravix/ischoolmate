import { isPlatformBrowser } from '@angular/common';
import { inject, Injectable, PLATFORM_ID, signal } from '@angular/core';

import {
  canAssignSchoolRole,
  hasRoleAccess,
  normalizeSchoolRole,
  SCHOOL_ROLE_CATALOG,
  type CanonicalSchoolRole,
  type SchoolRole
} from './role-access';

export { getSchoolRoleLabel, SCHOOL_ROLE_CATALOG } from './role-access';
export type { CanonicalSchoolRole, SchoolRole } from './role-access';

export interface SchoolAccount {
  id: string;
  loginRole: string;
  name: string;
  email: string;
  mobile: string;
  roles: SchoolRole[];
  address?: string;
  emergencyContactName?: string;
  emergencyContactRelationship?: string;
  emergencyContactMobile?: string;
  emergencyContactEmail?: string;
}

export interface SchoolStudent {
  id: string;
  name: string;
  photo: string;
  fatherName?: string;
  motherName?: string;
  address?: string;
  className: string;
  section: string;
  attendance: number;
  subjects: string[];
  incharge: string;
  supervisor: string;
  principal: string;
  parent: string;
  parentEmail: string;
  parentMobile: string;
  assignments: string[];
  status: 'Active' | 'Pending admission';
}

export interface SchoolNotification {
  id: string;
  recipientId: string;
  title: string;
  message: string;
  date: string;
  read: boolean;
}

export interface SchoolEmployee {
  id: string;
  loginRole: string;
  name: string;
  email: string;
  mobile: string;
  roles: SchoolRole[];
  address?: string;
  emergencyContactName?: string;
  emergencyContactRelationship?: string;
  emergencyContactMobile?: string;
  emergencyContactEmail?: string;
}

export interface EmployeeAttendance {
  id: string;
  employeeId: string;
  date: string;
  status: 'Present' | 'Absent';
}

export interface StudentAttendanceRecord {
  id: string;
  studentId: string;
  date: string;
  status: 'Present' | 'Absent' | 'Leave';
  markedBy: string;
}

interface LoginAccount extends SchoolAccount {
  password: string;
}

const INITIAL_PASSWORD = 'School@123';
export const LOCAL_MOBILE_OTP = '123456';
const SESSION_KEY = 'ischoolmate.session.v1';
const PASSWORDS_KEY = 'ischoolmate.passwords.v1';
const NOTIFICATIONS_KEY = 'ischoolmate.notifications.v1';
const LEAVES_KEY = 'ischoolmate.leaves.v1';
const MESSAGES_KEY = 'ischoolmate.messages.v1';
const ADMISSIONS_KEY = 'ischoolmate.admissions.v1';
const ACCOUNTS_KEY = 'ischoolmate.accounts.v1';
const REGISTERED_STUDENTS_KEY = 'ischoolmate.students.v1';
const EMPLOYEE_ATTENDANCE_KEY = 'ischoolmate.employee-attendance.v1';
const STUDENT_ATTENDANCE_KEY = 'ischoolmate.student-attendance.v1';

const ACCOUNTS: LoginAccount[] = [
  { id: 'JDKE101', loginRole: 'admin', name: 'Sanjit Kushwaha', email: 'sanjit.kushwaha@ischoolmate.test', mobile: '9000000001', roles: ['SUPER_ADMIN', 'SCHOOL_ADMIN', 'PRINCIPAL'], password: INITIAL_PASSWORD },
  { id: 'JDKE102', loginRole: 'supervisor', name: 'Manish Kushwaha', email: 'manish.kushwaha@ischoolmate.test', mobile: '9000000002', roles: ['SCHOOL_SUPERVISOR', 'TEACHER'], password: INITIAL_PASSWORD },
  { id: 'JDKE103', loginRole: 'incharge', name: 'Manju Kumari', email: 'manju.kumari@ischoolmate.test', mobile: '9000000003', roles: ['CLASS_INCHARGE', 'TEACHER'], password: INITIAL_PASSWORD },
  { id: 'JDKE104', loginRole: 'aarav', name: 'Aarav Kushwaha', email: 'aarav.kushwaha@ischoolmate.test', mobile: '9000000005', roles: ['STUDENT'], password: INITIAL_PASSWORD },
  { id: 'JDKE105', loginRole: 'aayan', name: 'Aayan Kushwaha', email: 'aayan.kushwaha@ischoolmate.test', mobile: '9000000006', roles: ['STUDENT'], password: INITIAL_PASSWORD },
  { id: 'JDKE106', loginRole: 'ayansh', name: 'Ayansh Kushwaha', email: 'ayansh.kushwaha@ischoolmate.test', mobile: '9000000007', roles: ['STUDENT'], password: INITIAL_PASSWORD },
  { id: 'JDKE107', loginRole: 'vishal', name: 'Vishal Kushwaha', email: 'vishal.kushwaha@ischoolmate.test', mobile: '9000000008', roles: ['STUDENT'], password: INITIAL_PASSWORD },
  { id: 'JDKE108', loginRole: 'navya', name: 'Navya Kushwaha', email: 'navya.kushwaha@ischoolmate.test', mobile: '9000000009', roles: ['STUDENT'], password: INITIAL_PASSWORD },
  { id: 'JDKE109', loginRole: 'parent', name: 'Sanju Kushwaha', email: 'parent@ischoolmate.test', mobile: '9000000010', roles: ['GUARDIAN'], password: INITIAL_PASSWORD }
];

export const SCHOOL_STUDENTS: SchoolStudent[] = [
  { id: 'JDKS101', name: 'Aa Kushwaha', photo: '/assets/images/default-avatar.svg', address: "abc", className: '5', section: 'A', attendance: 94, subjects: ['English', 'Mathematics', 'Science', 'Hindi'], incharge: 'Manju Kumari', supervisor: 'Manish Kushwaha', principal: 'Sanjit Kushwaha', parent: 'San Kushwaha', parentEmail: 'parent@ischoolmate.test', parentMobile: '9000000010', assignments: ['Fractions practice', 'Plants and their uses'], status: 'Active' },
  { id: 'JDKS102', name: 'Aayan Kushwaha', photo: '/assets/images/default-avatar.svg', address: "def", className: '4', section: 'B', attendance: 91, subjects: ['English', 'Mathematics', 'Science', 'Hindi'], incharge: 'Manju Kumari', supervisor: 'Manish Kushwaha', principal: 'Sanjit Kushwaha', parent: 'Jit Kushwaha', parentEmail: 'parent@ischoolmate.test', parentMobile: '9000000010', assignments: ['Reading log', 'Water cycle worksheet'], status: 'Active' },
  { id: 'JDKS103', name: 'Ayansh Kushwaha', photo: '/assets/images/default-avatar.svg', address: "ghi", className: '3', section: 'A', attendance: 96, subjects: ['English', 'Mathematics', 'Environmental Studies'], incharge: 'Manju Kumari', supervisor: 'Manish Kushwaha', principal: 'Sanjit Kushwaha', parent: 'Kush Kushwaha', parentEmail: 'parent@ischoolmate.test', parentMobile: '9000000010', assignments: ['Number patterns', 'My neighbourhood'], status: 'Active' },
  { id: 'JDKS104', name: 'Vishal Kushwaha', photo: '/assets/images/default-avatar.svg', address: "jkl", className: '5', section: 'B', attendance: 89, subjects: ['English', 'Mathematics', 'Science', 'Social Studies'], incharge: 'Manju Kumari', supervisor: 'Manish Kushwaha', principal: 'Sanjit Kushwaha', parent: 'Sanju Kushwaha', parentEmail: 'parent@ischoolmate.test', parentMobile: '9000000010', assignments: ['Geometry exercise', 'Local history notes'], status: 'Active' },
  { id: 'JDKS105', name: 'Navya Kushwaha', photo: '/assets/images/default-avatar.svg', address: "mno", className: '4', section: 'A', attendance: 98, subjects: ['English', 'Mathematics', 'Environmental Studies'], incharge: 'Manju Kumari', supervisor: 'Manish Kushwaha', principal: 'Sanjit Kushwaha', parent: 'Sam Kushwaha', parentEmail: 'parent@ischoolmate.test', parentMobile: '9000000010', assignments: ['Story reading', 'Shapes around us'], status: 'Active' },
  { id: 'JDKS106', name: 'Divyanshi Mourya', photo: '/assets/images/default-avatar.svg', address: "pqr", className: 'Pending', section: '—', attendance: 0, subjects: [], incharge: 'Pending assignment', supervisor: 'Manish Kushwaha', principal: 'Sanjit Kushwaha', parent: 'Parmod', parentEmail: '', parentMobile: '', assignments: [], status: 'Pending admission' },
  { id: 'JDKS107', name: 'Aarav Kushwaha', photo: '/assets/images/default-avatar.svg', address: "abc", className: '3', section: 'B', attendance: 94, subjects: ['English', 'Mathematics', 'Science', 'Hindi'], incharge: 'Manju Kumari', supervisor: 'Manish Kushwaha', principal: 'Sanjit Kushwaha', parent: 'San Kushwaha', parentEmail: 'parent@ischoolmate.test', parentMobile: '9000000010', assignments: ['Fractions practice', 'Plants and their uses'], status: 'Active' },
  { id: 'JDKS108', name: 'ASK Kushwaha', photo: '/assets/images/default-avatar.svg', address: "def", className: '5', section: 'A', attendance: 91, subjects: ['English', 'Mathematics', 'Science', 'Hindi'], incharge: 'Manju Kumari', supervisor: 'Manish Kushwaha', principal: 'Sanjit Kushwaha', parent: 'Jit Kushwaha', parentEmail: 'parent@ischoolmate.test', parentMobile: '9000000010', assignments: ['Reading log', 'Water cycle worksheet'], status: 'Active' },
  { id: 'JDKS109', name: 'AMK Kushwaha', photo: '/assets/images/default-avatar.svg', address: "ghi", className: '3', section: 'B', attendance: 96, subjects: ['English', 'Mathematics', 'Environmental Studies'], incharge: 'Manju Kumari', supervisor: 'Manish Kushwaha', principal: 'Sanjit Kushwaha', parent: 'Kush Kushwaha', parentEmail: 'parent@ischoolmate.test', parentMobile: '9000000010', assignments: ['Number patterns', 'My neighbourhood'], status: 'Active' },
  { id: 'JDKS110', name: 'VDK Kushwaha', photo: '/assets/images/default-avatar.svg', address: "jkl", className: '4', section: 'A', attendance: 89, subjects: ['English', 'Mathematics', 'Science', 'Social Studies'], incharge: 'Manju Kumari', supervisor: 'Manish Kushwaha', principal: 'Sanjit Kushwaha', parent: 'Sanju Kushwaha', parentEmail: 'parent@ischoolmate.test', parentMobile: '9000000010', assignments: ['Geometry exercise', 'Local history notes'], status: 'Active' },
  { id: 'JDKS111', name: 'NDK Kushwaha', photo: '/assets/images/default-avatar.svg', address: "mno", className: '5', section: 'B', attendance: 98, subjects: ['English', 'Mathematics', 'Environmental Studies'], incharge: 'Manju Kumari', supervisor: 'Manish Kushwaha', principal: 'Sanjit Kushwaha', parent: 'Sam Kushwaha', parentEmail: 'parent@ischoolmate.test', parentMobile: '9000000010', assignments: ['Story reading', 'Shapes around us'], status: 'Active' },
  { id: 'JDKS112', name: 'DPM Mourya', photo: '/assets/images/default-avatar.svg', address: "pqr", className: 'Pending', section: '—', attendance: 0, subjects: [], incharge: 'Pending assignment', supervisor: 'Manish Kushwaha', principal: 'Sanjit Kushwaha', parent: 'Parmod', parentEmail: '', parentMobile: '', assignments: [], status: 'Pending admission' },
  { id: 'JDKS113', name: 'Sweta Mourya', photo: '/assets/images/default-avatar.svg', address: "stu", className: 'Pending', section: '—', attendance: 0, subjects: [], incharge: 'Pending assignment', supervisor: 'Manish Kushwaha', principal: 'Sanjit Kushwaha', parent: 'Kumar ', parentEmail: '', parentMobile: '', assignments: [], status: 'Pending admission' }
];

const DEFAULT_NOTIFICATIONS: SchoolNotification[] = [
  { id: 'notice-1', recipientId: 'all', title: 'Welcome to the new school portal', message: 'Your school information and updates are available from your dashboard.', date: '2026-12-15', read: false },
  { id: 'notice-2', recipientId: 'aarav', title: 'Mathematics assignment', message: 'Fractions practice is due this Friday.', date: '2026-12-14', read: false },
  { id: 'notice-3', recipientId: 'parent', title: 'Parent meeting', message: 'Contact the class incharge to arrange a meeting time.', date: '2026-12-13', read: false },
  { id: 'notice-4', recipientId: 'admin', title: 'Admissions awaiting review', message: 'Divyanshi Mourya and Sweta Mourya have pending admission records.', date: '2026-12-15', read: false }
];

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  readonly currentUser = signal<SchoolAccount | null>(this.restoreSession());

  login(email: string, password: string): boolean {
    const value = email.trim().toLowerCase();
    const account = this.getLoginAccounts().find(item => item.email.toLowerCase() === value);
    if (!account || this.getPassword(account.id, account.password) !== password) {
      return false;
    }

    this.startSession(account);
    return true;
  }

  loginWithMobileOtp(mobile: string, otp: string): boolean {
    const value = mobile.trim();
    const account = this.getLoginAccounts().find(item => item.mobile === value);
    if (!account || otp !== LOCAL_MOBILE_OTP) return false;
    this.startSession(account);
    return true;
  }

  private startSession(account: LoginAccount): void {
    const { password: _password, ...user } = account;
    this.currentUser.set(user);
    if (this.isBrowser) {
      localStorage.removeItem(SESSION_KEY);
      sessionStorage.setItem(SESSION_KEY, user.id);
    }
  }

  logout(): void {
    this.currentUser.set(null);
    if (this.isBrowser) {
      localStorage.removeItem(SESSION_KEY);
      sessionStorage.removeItem(SESSION_KEY);
    }
  }

  hasRole(role: SchoolRole): boolean {
    return this.currentUser()?.roles.some(userRole =>
      normalizeSchoolRole(userRole) === normalizeSchoolRole(role)
    ) ?? false;
  }

  hasRoleAccess(requiredRole: SchoolRole): boolean {
    return hasRoleAccess(this.currentUser()?.roles ?? [], requiredRole);
  }

  getAssignableRoles(): CanonicalSchoolRole[] {
    const roles = this.currentUser()?.roles ?? [];
    return SCHOOL_ROLE_CATALOG
      .map(item => item.role)
      .filter(role => canAssignSchoolRole(roles, role));
  }

  getStudentsForCurrentUser(): SchoolStudent[] {
    const user = this.currentUser();
    if (!user) return [];
    const statuses = this.readJson<Record<string, SchoolStudent['status']>>(ADMISSIONS_KEY) ?? {};
    const registeredStudents = this.readJson<SchoolStudent[]>(REGISTERED_STUDENTS_KEY) ?? [];
    const students = [...SCHOOL_STUDENTS, ...registeredStudents].map(student => ({
      ...student,
      status: statuses[student.id] ?? student.status
    }));
    if (hasRoleAccess(user.roles, 'ACCOUNTANT')) {
      return students;
    }
    if (user.roles.some(role => normalizeSchoolRole(role) === 'GUARDIAN')) {
      return students.filter(student =>
        student.status === 'Active'
        && (student.parentEmail === user.email || student.parentMobile === user.mobile)
      );
    }
    return students.filter(student => student.id === user.id);
  }

  getStudentsForAttendance(): SchoolStudent[] {
    const user = this.currentUser();
    if (!user) return [];

    if (hasRoleAccess(user.roles, 'TEACHER')) {
      const statuses = this.readJson<Record<string, SchoolStudent['status']>>(ADMISSIONS_KEY) ?? {};
      const registeredStudents = this.readJson<SchoolStudent[]>(REGISTERED_STUDENTS_KEY) ?? [];
      return [...SCHOOL_STUDENTS, ...registeredStudents]
        .map(student => ({ ...student, status: statuses[student.id] ?? student.status }))
        .filter(student => student.status === 'Active');
    }

    return this.getStudentsForCurrentUser().filter(student => student.status === 'Active');
  }

  getStudentAttendanceRecords(studentId: string): StudentAttendanceRecord[] {
    if (!this.getStudentsForAttendance().some(student => student.id === studentId)) return [];
    return (this.readJson<StudentAttendanceRecord[]>(STUDENT_ATTENDANCE_KEY) ?? [])
      .filter(record => record.studentId === studentId)
      .sort((a, b) => b.date.localeCompare(a.date));
  }

  markStudentAttendance(studentId: string, date: string, status: StudentAttendanceRecord['status']): boolean {
    const user = this.currentUser();
    if (!user || !hasRoleAccess(user.roles, 'TEACHER')) return false;
    if (status !== 'Present' && status !== 'Absent' && status !== 'Leave') return false;
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || date > this.localDate()) return false;
    const [year, month, day] = date.split('-').map(Number);
    if (new Date(Date.UTC(year, month - 1, day)).toISOString().slice(0, 10) !== date) return false;
    if (!this.getStudentsForAttendance().some(student => student.id === studentId)) return false;

    const records = this.readJson<StudentAttendanceRecord[]>(STUDENT_ATTENDANCE_KEY) ?? [];
    const uniqueRecords = records.filter(record => record.studentId !== studentId || record.date !== date);
    uniqueRecords.push({
      id: `${studentId}-${date}`,
      studentId,
      date,
      status,
      markedBy: user.id
    });
    this.writeJson(STUDENT_ATTENDANCE_KEY, uniqueRecords);
    return true;
  }

  saveStudentAttendanceBatch(
    date: string,
    marks: Array<{ studentId: string; status: StudentAttendanceRecord['status'] }>
  ): boolean {
    const user = this.currentUser();
    if (!user || !hasRoleAccess(user.roles, 'TEACHER') || marks.length === 0) return false;
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || date > this.localDate()) return false;
    const [year, month, day] = date.split('-').map(Number);
    if (new Date(Date.UTC(year, month - 1, day)).toISOString().slice(0, 10) !== date) return false;

    const studentIds = marks.map(mark => mark.studentId);
    if (new Set(studentIds).size !== studentIds.length) return false;
    if (!marks.every(mark =>
      (mark.status === 'Present' || mark.status === 'Absent' || mark.status === 'Leave')
      && this.getStudentsForAttendance().some(student => student.id === mark.studentId)
    )) return false;

    const updatedIds = new Set(studentIds);
    const records = (this.readJson<StudentAttendanceRecord[]>(STUDENT_ATTENDANCE_KEY) ?? [])
      .filter(record => record.date !== date || !updatedIds.has(record.studentId));
    records.push(...marks.map(mark => ({
      id: `${mark.studentId}-${date}`,
      studentId: mark.studentId,
      date,
      status: mark.status,
      markedBy: user.id
    })));
    this.writeJson(STUDENT_ATTENDANCE_KEY, records);
    return true;
  }

  getStudentAdminMessages(studentId: string): SchoolNotification[] {
    if (!this.getStudentsForAttendance().some(student => student.id === studentId)) return [];
    const notices = this.readJson<SchoolNotification[]>(NOTIFICATIONS_KEY) ?? DEFAULT_NOTIFICATIONS;
    return notices
      .filter(notice => notice.recipientId === studentId)
      .sort((a, b) => b.date.localeCompare(a.date));
  }

  sendStudentAdminMessage(studentId: string, message: string): boolean {
    if (!this.hasRoleAccess('ADMINISTRATOR') || !message.trim()) return false;
    const student = [...SCHOOL_STUDENTS, ...(this.readJson<SchoolStudent[]>(REGISTERED_STUDENTS_KEY) ?? [])]
      .find(item => item.id === studentId && item.status === 'Active');
    if (!student) return false;

    const notices = this.readJson<SchoolNotification[]>(NOTIFICATIONS_KEY) ?? DEFAULT_NOTIFICATIONS;
    notices.unshift({
      id: `admin-note-${Date.now()}-${notices.length}`,
      recipientId: student.id,
      title: 'Administration message',
      message: message.trim(),
      date: this.localDate(),
      read: false
    });
    this.writeJson(NOTIFICATIONS_KEY, notices);
    return true;
  }

  getEmployeeDirectory(): SchoolEmployee[] {
    return this.getLoginAccounts()
      .filter(account => account.roles.some(role => {
        const canonicalRole = normalizeSchoolRole(role);
        return canonicalRole !== 'STUDENT' && canonicalRole !== 'GUARDIAN';
      }))
      .map(({
        id,
        loginRole,
        name,
        email,
        mobile,
        roles,
        address,
        emergencyContactName,
        emergencyContactRelationship,
        emergencyContactMobile,
        emergencyContactEmail
      }) => ({
        id,
        loginRole,
        name,
        email,
        mobile,
        roles,
        address,
        emergencyContactName,
        emergencyContactRelationship,
        emergencyContactMobile,
        emergencyContactEmail
      }));
  }

  getStudentDirectory(): SchoolAccount[] {
    return this.getLoginAccounts()
      .filter(account => account.roles.includes('STUDENT'))
      .map(({ id, loginRole, name, email, mobile, roles }) => ({ id, loginRole, name, email, mobile, roles }));
  }

  getEmployeeAttendance(employeeId: string): EmployeeAttendance[] {
    return (this.readJson<EmployeeAttendance[]>(EMPLOYEE_ATTENDANCE_KEY) ?? [])
      .filter(record => record.employeeId === employeeId)
      .sort((a, b) => b.date.localeCompare(a.date));
  }

  markEmployeeAttendance(employeeId: string, status: EmployeeAttendance['status']): boolean {
    const actingRoles = this.currentUser()?.roles ?? [];
    if (!hasRoleAccess(actingRoles, 'SCHOOL_SUPERVISOR')) return false;
    const employee = this.getEmployeeDirectory().find(account => account.id === employeeId);
    if (!employee || !employee.roles.every(role =>
      canAssignSchoolRole(actingRoles, normalizeSchoolRole(role))
    )) {
      return false;
    }

    const now = new Date();
    const date = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
    const attendance = this.readJson<EmployeeAttendance[]>(EMPLOYEE_ATTENDANCE_KEY) ?? [];
    const existing = attendance.find(record => record.employeeId === employeeId && record.date === date);
    if (existing) {
      existing.status = status;
    } else {
      attendance.push({ id: `${employeeId}-${date}`, employeeId, date, status });
    }
    this.writeJson(EMPLOYEE_ATTENDANCE_KEY, attendance);
    return true;
  }

  registerUser(input: {
    name: string;
    email: string;
    mobile: string;
    roles?: SchoolRole[];
    role?: SchoolRole;
    password: string;
    className?: string;
    section?: string;
    address?: string;
    fatherName?: string;
    motherName?: string;
    parentEmail?: string;
    parentMobile?: string;
    emergencyContactName?: string;
    emergencyContactRelationship?: string;
    emergencyContactMobile?: string;
    emergencyContactEmail?: string;
  }): 'success' | 'duplicate' | 'unauthorized' {
    if (!this.hasRoleAccess('ADMINISTRATOR')) return 'unauthorized';
    const requestedRoles = input.roles?.length ? input.roles : input.role ? [input.role] : [];
    const normalizedRoles = [...new Set(requestedRoles.map(normalizeSchoolRole))];
    if (!normalizedRoles.length || normalizedRoles.some(role =>
      !canAssignSchoolRole(this.currentUser()?.roles ?? [], role)
    )) {
      return 'unauthorized';
    }

    const email = input.email.trim().toLowerCase();
    const mobile = input.mobile.trim();
    if (this.getLoginAccounts().some(account =>
      account.email.toLowerCase() === email || account.mobile === mobile
    )) {
      return 'duplicate';
    }

    const id = `user-${Date.now().toString(36)}-${this.getLoginAccounts().length + 1}`;
    const account: SchoolAccount = {
      id,
      loginRole: input.name.trim().toUpperCase().replace(/\s+/g, '-'),
      name: input.name.trim(),
      email,
      mobile,
      roles: normalizedRoles,
      address: input.address?.trim() || undefined,
      emergencyContactName: input.emergencyContactName?.trim() || undefined,
      emergencyContactRelationship: input.emergencyContactRelationship?.trim() || undefined,
      emergencyContactMobile: input.emergencyContactMobile?.trim() || undefined,
      emergencyContactEmail: input.emergencyContactEmail?.trim().toLowerCase() || undefined
    };
    const accounts = this.readJson<SchoolAccount[]>(ACCOUNTS_KEY) ?? [];
    accounts.push(account);
    this.writeJson(ACCOUNTS_KEY, accounts);

    const passwords = this.readJson<Record<string, string>>(PASSWORDS_KEY) ?? {};
    passwords[id] = input.password;
    this.writeJson(PASSWORDS_KEY, passwords);

    if (normalizedRoles.includes('STUDENT')) {
      const students = this.readJson<SchoolStudent[]>(REGISTERED_STUDENTS_KEY) ?? [];
      students.push({
        id,
        name: account.name,
        fatherName: input.fatherName?.trim() || undefined,
        motherName: input.motherName?.trim() || undefined,
        address: input.address?.trim() || undefined,
        className: input.className?.trim() || 'Unassigned',
        photo: '/assets/images/default-avatar.svg',
        section: input.section?.trim() || '—',
        attendance: 0,
        subjects: [],
        incharge: 'Pending assignment',
        supervisor: 'Pending assignment',
        principal: 'Sanjit Kushwaha',
        parent: input.fatherName?.trim() || input.motherName?.trim() || 'Not linked',
        parentEmail: input.parentEmail?.trim().toLowerCase() || '',
        parentMobile: input.parentMobile?.trim() || '',
        assignments: [],
        status: 'Active'
      });
      this.writeJson(REGISTERED_STUDENTS_KEY, students);
    }
    return 'success';
  }

  updateAdmission(studentId: string, status: 'Active' | 'Pending admission'): boolean {
    if (!this.hasRoleAccess('ADMINISTRATOR')) return false;
    if (!this.getStudentsForCurrentUser().some(student => student.id === studentId)) return false;
    const statuses = this.readJson<Record<string, SchoolStudent['status']>>(ADMISSIONS_KEY) ?? {};
    statuses[studentId] = status;
    this.writeJson(ADMISSIONS_KEY, statuses);
    return true;
  }

  getNotifications(): SchoolNotification[] {
    const user = this.currentUser();
    if (!user) return [];
    const saved = this.readJson<SchoolNotification[]>(NOTIFICATIONS_KEY);
    const notices = saved ?? DEFAULT_NOTIFICATIONS;
    return notices.filter(item => item.recipientId === 'all' || item.recipientId === user.id);
  }

  markNotificationRead(id: string): void {
    const notices = this.readJson<SchoolNotification[]>(NOTIFICATIONS_KEY) ?? DEFAULT_NOTIFICATIONS;
    this.writeJson(NOTIFICATIONS_KEY, notices.map(item => item.id === id ? { ...item, read: true } : item));
  }

  submitLeave(
    target: SchoolAccount,
    targetRole: SchoolRole,
    targetType: string,
    startDate: string,
    endDate: string,
    reason: string
  ): void {
    const entries = this.readJson<Array<Record<string, string>>>(LEAVES_KEY) ?? [];
    entries.unshift({
      id: `leave-${Date.now()}-${entries.length + 1}`,
      studentId: target.id,
      targetId: target.id,
      targetName: target.name,
      targetEmail: target.email,
      targetMobile: target.mobile,
      targetRole,
      targetType,
      startDate,
      endDate,
      reason,
      status: 'Pending',
      submittedBy: this.currentUser()?.id ?? ''
    });
    this.writeJson(LEAVES_KEY, entries);
  }

  getLeaves(): Array<Record<string, string>> {
    const user = this.currentUser();
    const entries = this.readJson<Array<Record<string, string>>>(LEAVES_KEY) ?? [];
    if (!user) return [];
    if (hasRoleAccess(user.roles, 'ADMINISTRATOR')) return entries;
    return entries.filter(entry => {
      const targetId = entry['targetId'] ?? entry['studentId'] ?? '';
      const ownRequest = entry['submittedBy'] === user?.id || targetId === user?.id;
      const targetRole = this.getLeaveTargetRole(entry);
      if (hasRoleAccess(user.roles, 'SCHOOL_SUPERVISOR')) {
        return ownRequest || targetRole === 'STUDENT' || targetRole === 'TEACHER' || targetRole === 'ACCOUNTANT';
      }
      if (hasRoleAccess(user.roles, 'ACCOUNTANT')) return ownRequest || targetRole === 'STUDENT';
      if (user.roles.some(role => normalizeSchoolRole(role) === 'GUARDIAN')) {
        const childIds = new Set(this.getStudentsForCurrentUser().map(student => student.id));
        return childIds.has(entry['targetId'] ?? entry['studentId'] ?? '');
      }
      return ownRequest;
    });
  }

  updateLeave(id: string, status: 'Approved' | 'Rejected'): boolean {
    const entries = this.readJson<Array<Record<string, string>>>(LEAVES_KEY) ?? [];
    const leave = entries.find(entry => entry['id'] === id);
    if (!leave || !this.canUpdateLeave(leave)) return false;
    this.writeJson(LEAVES_KEY, entries.map(entry => entry['id'] === id ? { ...entry, status } : entry));
    return true;
  }

  canUpdateLeave(leave: Record<string, string>): boolean {
    const user = this.currentUser();
    const targetId = leave['targetId'] ?? leave['studentId'] ?? '';
    return !!user
      && hasRoleAccess(user.roles, 'SCHOOL_SUPERVISOR')
      && leave['submittedBy'] !== user.id
      && targetId !== user.id
      && this.getLeaves().some(entry => entry['id'] === leave['id']);
  }

  sendMessage(recipient: string, message: string): void {
    const entries = this.readJson<Array<Record<string, string>>>(MESSAGES_KEY) ?? [];
    entries.unshift({
      from: this.currentUser()?.name ?? '',
      recipient,
      message,
      date: new Date().toISOString()
    });
    this.writeJson(MESSAGES_KEY, entries);
  }

  getMessages(): Array<Record<string, string>> {
    const user = this.currentUser();
    const entries = this.readJson<Array<Record<string, string>>>(MESSAGES_KEY) ?? [];
    return entries.filter(entry => entry['from'] === user?.name);
  }

  changePassword(currentPassword: string, nextPassword: string): boolean {
    const user = this.currentUser();
    if (!user || this.getPassword(user.id, INITIAL_PASSWORD) !== currentPassword) return false;
    const passwords = this.readJson<Record<string, string>>(PASSWORDS_KEY) ?? {};
    passwords[user.id] = nextPassword;
    this.writeJson(PASSWORDS_KEY, passwords);
    return true;
  }

  resetPassword(identifier: string, nextPassword: string): boolean {
    const managerRoles = this.currentUser()?.roles ?? [];
    if (!hasRoleAccess(managerRoles, 'ADMINISTRATOR')) return false;
    const value = identifier.trim().toLowerCase();
    const account = this.getLoginAccounts().find(item => item.email.toLowerCase() === value || item.mobile === value);
    if (!account || !account.roles.every(role =>
      canAssignSchoolRole(managerRoles, normalizeSchoolRole(role))
    )) {
      return false;
    }
    const passwords = this.readJson<Record<string, string>>(PASSWORDS_KEY) ?? {};
    passwords[account.id] = nextPassword;
    this.writeJson(PASSWORDS_KEY, passwords);
    return true;
  }

  private restoreSession(): SchoolAccount | null {
    if (!this.isBrowser) return null;
    localStorage.removeItem(SESSION_KEY);
    const id = sessionStorage.getItem(SESSION_KEY);
    const account = this.getLoginAccounts().find(item => item.id === id);
    if (!account) return null;
    const { password: _password, ...user } = account;
    return user;
  }

  private getLoginAccounts(): LoginAccount[] {
    const registered = this.readJson<SchoolAccount[]>(ACCOUNTS_KEY) ?? [];
    return [
      ...ACCOUNTS,
      ...registered.map(account => ({
        ...account,
        roles: account.roles.map(role => normalizeSchoolRole(role)),
        password: this.getPassword(account.id, '')
      }))
    ];
  }

  private getPassword(id: string, fallback: string): string {
    return this.readJson<Record<string, string>>(PASSWORDS_KEY)?.[id] ?? fallback;
  }

  private getLeaveTargetRole(leave: Record<string, string>): SchoolRole | undefined {
    const storedRole = leave['targetRole'];
    if (this.isSchoolRole(storedRole)) return normalizeSchoolRole(storedRole);
    const targetId = leave['targetId'] ?? leave['studentId'];
    return this.getLoginAccounts().find(account => account.id === targetId)?.roles[0];
  }

  private isSchoolRole(role: string | undefined): role is SchoolRole {
    return SCHOOL_ROLE_CATALOG.some(item => item.role === role)
      || role === 'ADMIN'
      || role === 'SUPERVISOR'
      || role === 'STAFF'
      || role === 'PARENT';
  }

  private readJson<T>(key: string): T | null {
    if (!this.isBrowser) return null;
    const value = localStorage.getItem(key);
    if (!value) return null;
    return JSON.parse(value) as T;
  }

  private writeJson(key: string, value: unknown): void {
    if (this.isBrowser) localStorage.setItem(key, JSON.stringify(value));
  }

  private writeStorage(key: string, value: string): void {
    if (this.isBrowser) localStorage.setItem(key, value);
  }

  private localDate(): string {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
  }

}
