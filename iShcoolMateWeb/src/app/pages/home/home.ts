import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {

  menuOpen = false;

  services = [
    {
      icon: '🎓',
      title: 'Student Management',
      description: 'Manage student profiles, admissions and academic records.'
    },
    {
      icon: '👨‍🏫',
      title: 'Teacher Management',
      description: 'Manage teacher profiles, schedules and responsibilities.'
    },
    {
      icon: '📅',
      title: 'Attendance Management',
      description: 'Track student and teacher attendance digitally.'
    },
    {
      icon: '📝',
      title: 'Examination Management',
      description: 'Manage examinations, marks and report cards.'
    },
    {
      icon: '💰',
      title: 'Fee Management',
      description: 'Manage fee structures, payments and outstanding dues.'
    },
    {
      icon: '📊',
      title: 'Reports & Analytics',
      description: 'Generate academic and administrative reports.'
    }
  ];

  toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
  }

  closeMenu(): void {
    this.menuOpen = false;
  }
}