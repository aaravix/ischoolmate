import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SchoolCarousel, SchoolCarouselSlide } from './school-carousel';

describe('SchoolCarousel', () => {
  let fixture: ComponentFixture<SchoolCarousel>;

  const slides: SchoolCarouselSlide[] = [
    { id: 'one', eyebrow: 'Welcome', title: 'Learning begins here', description: 'A supportive school environment.', imageUrl: '/one.jpg', imageAlt: 'A classroom', actionLabel: 'About us', actionUrl: '#about' },
    { id: 'two', eyebrow: 'Academics', title: 'Explore and discover', description: 'Hands-on school learning.', imageUrl: '/two.jpg', imageAlt: 'Science equipment', actionLabel: 'Services', actionUrl: '#services' },
    { id: 'three', eyebrow: 'Community', title: 'Growing together', description: 'School and family connection.', imageUrl: '/three.jpg', imageAlt: 'Students studying', actionLabel: 'Contact us', actionUrl: '#contact' },
    { id: 'four', eyebrow: 'Resources', title: 'Tools for learning', description: 'Resources for every learner.', imageUrl: '/four.jpg', imageAlt: 'Books and pencils', actionLabel: 'Services', actionUrl: '#services' },
    { id: 'five', eyebrow: 'Classrooms', title: 'A place to learn', description: 'A welcoming classroom.', imageUrl: '/five.jpg', imageAlt: 'An empty classroom', actionLabel: 'About us', actionUrl: '#about' }
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SchoolCarousel]
    }).compileComponents();
    fixture = TestBed.createComponent(SchoolCarousel);
    fixture.componentRef.setInput('slides', slides);
    fixture.componentRef.setInput('autoPlayIntervalMs', 0);
    fixture.detectChanges();
  });

  afterEach(() => fixture.destroy());

  it('renders the provided slide data and accessible navigation', () => {
    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelectorAll('[aria-roledescription="slide"]').length).toBe(5);
    expect(element.querySelector('h2')?.textContent).toContain('Learning begins here');
    expect(element.querySelector('[aria-label="Next slide"]')).not.toBeNull();
    expect(element.querySelector('[aria-label="Previous slide"]')).not.toBeNull();
  });

  it('wraps between slides and allows selecting a specific slide', () => {
    const component = fixture.componentInstance;
    component.previous();
    expect(component.activeIndex).toBe(4);
    component.next();
    expect(component.activeIndex).toBe(0);
    component.showSlide(2);
    expect(component.activeIndex).toBe(2);
  });
});
