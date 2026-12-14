import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

import { AuthService } from './auth.service';

export const clearSessionForPublicPage: CanActivateFn = () => {
  inject(AuthService).logout();
  return true;
};

export const dashboardGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  return auth.currentUser() ? true : inject(Router).createUrlTree(['/login']);
};

export const adminGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  return auth.hasRoleAccess('ADMINISTRATOR')
    ? true
    : inject(Router).createUrlTree(['/dashboard']);
};

export const supervisorGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  return auth.hasRoleAccess('SCHOOL_SUPERVISOR')
    ? true
    : inject(Router).createUrlTree(['/dashboard']);
};
