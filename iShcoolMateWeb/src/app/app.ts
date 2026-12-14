
import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { Header } from './pages/layout/header/header';
import { Footer } from './pages/layout/footer/footer';
import { AuthService } from './dashboard/auth/auth.service';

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
  readonly auth = inject(AuthService);
}