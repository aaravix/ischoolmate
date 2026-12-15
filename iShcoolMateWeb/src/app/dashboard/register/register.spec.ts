import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';

import { AuthService } from '../auth/auth.service';
import { RegisterUser } from './register';

describe('RegisterUser role selection', () => {
  let auth: AuthService;

  beforeEach(async () => {
    localStorage.clear();
    sessionStorage.clear();
    await TestBed.configureTestingModule({
      imports: [RegisterUser],
      providers: [provideRouter([{ path: 'dashboard/register', component: RegisterUser }])]
    }).compileComponents();
    auth = TestBed.inject(AuthService);
    expect(auth.login('sanjit.kushwaha@ischoolmate.test', 'School@123')).toBe(true);
  });

  it('renders the dedicated registration component for the requested role', async () => {
    const router = TestBed.inject(Router);

    for (const role of ['STUDENT', 'TEACHER', 'ACCOUNTANT'] as const) {
      await router.navigateByUrl(`/dashboard/register?role=${role}`);
      const fixture = TestBed.createComponent(RegisterUser);
      fixture.detectChanges();

      expect(fixture.componentInstance.activeTab).toBe(role === 'STUDENT' ? 'STUDENT' : 'EMPLOYEE');
      expect(fixture.nativeElement.querySelector(
        role === 'STUDENT' ? 'app-student-registration' : 'app-employee-registration'
      )).not.toBeNull();
      if (role !== 'STUDENT') {
        expect((fixture.nativeElement.querySelector('#employeeRole') as HTMLSelectElement).value).toBe(role);
      }

      fixture.destroy();
    }
  });

  it('loads the selected form when a registration tab is clicked', async () => {
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/dashboard/register');
    const fixture = TestBed.createComponent(RegisterUser);
    fixture.detectChanges();

    const tabs = fixture.nativeElement.querySelectorAll('a[role="tab"]') as NodeListOf<HTMLAnchorElement>;
    const teacherTab = Array.from(tabs).find(button => button.textContent?.trim() === 'Teacher / Staff');
    expect(teacherTab).toBeDefined();
    teacherTab?.click();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(router.url).toBe('/dashboard/register?role=TEACHER');
    expect(fixture.nativeElement.querySelector('app-student-registration')).toBeNull();
    expect(fixture.nativeElement.querySelector('app-employee-registration')).not.toBeNull();
  });

  it('does not show an Other Roles tab', async () => {
    await TestBed.inject(Router).navigateByUrl('/dashboard/register');
    const fixture = TestBed.createComponent(RegisterUser);
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).not.toContain('Other roles');
  });
});
