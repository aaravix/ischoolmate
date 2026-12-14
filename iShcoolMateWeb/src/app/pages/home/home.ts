import { Component } from '@angular/core';

import { SchoolCarousel, SchoolCarouselSlide } from '../carousel/school-carousel';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [SchoolCarousel],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {

  menuOpen = false;

  readonly heroSlides: SchoolCarouselSlide[] = [
    {
      id: 'learning-space',
      eyebrow: 'A place to grow',
      title: 'A welcoming space for learning',
      description: 'Build confidence and curiosity in a classroom designed to support every learner.',
      imageUrl: '/images/school-carousel/classroom-space.jpg',
      imageAlt: 'A bright classroom arranged for a lesson',
      actionLabel: 'Discover our approach',
      actionUrl: '#about'
    },
    {
      id: 'classroom-learning',
      eyebrow: 'Every learner matters',
      title: 'Bring lessons to life',
      description: 'Support engaging lessons and keep teachers, students and families connected.',
      imageUrl: '/images/school-carousel/classroom.jpg',
      imageAlt: 'A teacher leading a lesson with students',
      actionLabel: 'Explore services',
      actionUrl: '#services'
    },
    {
      id: 'science-discovery',
      eyebrow: 'Curiosity in action',
      title: 'Discover, experiment, understand',
      description: 'Encourage students to ask questions and explore new ideas through practical learning.',
      imageUrl: '/images/school-carousel/science-lab.jpg',
      imageAlt: 'Laboratory glassware arranged for a science experiment',
      actionLabel: 'Explore academics',
      actionUrl: '#services'
    },
    {
      id: 'student-progress',
      eyebrow: 'Progress you can follow',
      title: 'Keep school and home connected',
      description: 'Bring attendance, assignments and school updates together in one clear place.',
      imageUrl: '/images/school-carousel/student-learning.jpg',
      imageAlt: 'A student writing in a notebook',
      actionLabel: 'See how it works',
      actionUrl: '#services'
    },
    {
      id: 'learning-resources',
      eyebrow: 'Ready for what is next',
      title: 'Give every learner room to thrive',
      description: 'Make school information and learning resources easier for students and families to find.',
      imageUrl: '/images/school-carousel/learning-resources.jpg',
      imageAlt: 'Books, pencils and learning blocks on a desk',
      actionLabel: 'Get in touch',
      actionUrl: '#contact'
    }
  ];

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