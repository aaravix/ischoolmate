import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { Login } from './login';

describe('Login', () => {
  let component: Login;
  let fixture: ComponentFixture<Login>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Login],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(Login);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('validates the email field bound by the login template', () => {
    component.username = 'sanjit.kushwaha@ischoolmate.test';
    expect(component.isValidEmail()).toBe(true);
    component.username = 'invalid-email';
    expect(component.isValidEmail()).toBe(false);
  });

  it('clears a requested OTP when the mobile number changes', () => {
    component.loginMode = 'otp';
    component.otpRequested = true;
    component.otp = '123456';
    component.onMobileChanged();

    expect(component.otpRequested).toBe(false);
    expect(component.otp).toBe('');
  });
});
