import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';

import { AuthService } from './dashboard/auth/auth.service';
import { App } from './app';
import { routes } from './app.routes';

describe('App', () => {
  beforeEach(async () => {
    localStorage.clear();
    sessionStorage.clear();
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes)],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render title', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('app-header a')?.textContent).toContain('iSchool');
  });

  it('keeps public header and footer visible when a user is signed in', () => {
    const auth = TestBed.inject(AuthService);
    expect(auth.login('sanjit.kushwaha@ischoolmate.test', 'School@123')).toBe(true);

    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('app-header')).not.toBeNull();
    expect(compiled.querySelector('app-footer')).not.toBeNull();
  });

  it('clears the session when navigating directly to login or the landing page', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await fixture.whenStable();
    const auth = TestBed.inject(AuthService);
    const router = TestBed.inject(Router);

    expect(auth.login('sanjit.kushwaha@ischoolmate.test', 'School@123')).toBe(true);
    await router.navigateByUrl('/login');
    expect(auth.currentUser()).toBeNull();
    expect(sessionStorage.getItem('ischoolmate.session.v1')).toBeNull();

    expect(auth.login('sanjit.kushwaha@ischoolmate.test', 'School@123')).toBe(true);
    await router.navigateByUrl('/');
    expect(auth.currentUser()).toBeNull();
    expect(sessionStorage.getItem('ischoolmate.session.v1')).toBeNull();
  });
});
