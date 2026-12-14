
import { Component, inject } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';

import { Header } from './pages/layout/header/header';
import { Footer } from './pages/layout/footer/footer';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    Header,
    Footer,
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  private readonly router = inject(Router);

  get isDashboardRoute(): boolean {
    const path = this.router.url.split('?')[0];
    return path === '/dashboard' || path.startsWith('/dashboard/');
  }
}