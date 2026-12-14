import { Routes } from '@angular/router';
import { ForgotPassword } from './pages/forgot-password/forgot-password';
import { dashboardRoutes } from './dashboard/config/dashboard.routes';
import { clearSessionForPublicPage } from './dashboard/auth/auth.guard';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    canActivate: [clearSessionForPublicPage],
    loadComponent: () =>
      import('./pages/home/home')
        .then(m => m.Home)
  },
  {
    path: 'login',
    canActivate: [clearSessionForPublicPage],
    loadComponent: () =>
      import('./pages/login/login')
        .then(m => m.Login)
  },
  ...dashboardRoutes,
  {
    path: 'forgot-password',
    component: ForgotPassword
  },
  {
    path: '**',
    redirectTo: ''
  }
];