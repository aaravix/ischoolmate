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

  it('preselects the role requested by the admission queue shortcut', async () => {
    const router = TestBed.inject(Router);

    for (const role of ['STUDENT', 'TEACHER', 'ACCOUNTANT'] as const) {
      await router.navigateByUrl(`/dashboard/register?role=${role}`);
      const fixture = TestBed.createComponent(RegisterUser);

      expect(fixture.componentInstance.accountRoles).toEqual([role]);

      fixture.destroy();
    }
  });
});
