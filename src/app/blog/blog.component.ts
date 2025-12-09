import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BlogCardComponent } from './blog-card/blog-card.component';

@Component({
  selector: 'app-blog',
  standalone: true,
  imports: [CommonModule, BlogCardComponent],
  templateUrl: './blog.component.html',
  styleUrl: './blog.component.scss'
})
export class BlogComponent {
  blogs = [
    { title: 'The Future of Angular', summary: 'Deep dive into signals and standalone components.', image: 'https://placehold.co/600x400/1e293b/64ffda?text=Angular+Future', link: '#' },
    { title: 'Mastering Tailwind CSS', summary: 'Utility-first CSS strategies for scalable apps.', image: 'https://placehold.co/600x400/1e293b/64ffda?text=Tailwind+Mastery', link: '#' },
    { title: 'Mastering Tailwind CSS', summary: 'Utility-first CSS strategies for scalable apps.', image: 'https://placehold.co/600x400/1e293b/64ffda?text=Tailwind+Mastery', link: '#' },
    { title: 'Mastering Tailwind CSS', summary: 'Utility-first CSS strategies for scalable apps.', image: 'https://placehold.co/600x400/1e293b/64ffda?text=Tailwind+Mastery', link: '#' },
    { title: 'Mastering Tailwind CSS', summary: 'Utility-first CSS strategies for scalable apps.', image: 'https://placehold.co/600x400/1e293b/64ffda?text=Tailwind+Mastery', link: '#' },
    { title: 'Mastering Tailwind CSS', summary: 'Utility-first CSS strategies for scalable apps.', image: 'https://placehold.co/600x400/1e293b/64ffda?text=Tailwind+Mastery', link: '#' },
    { title: 'Mastering Tailwind CSS', summary: 'Utility-first CSS strategies for scalable apps.', image: 'https://placehold.co/600x400/1e293b/64ffda?text=Tailwind+Mastery', link: '#' },
    { title: 'Mastering Tailwind CSS', summary: 'Utility-first CSS strategies for scalable apps.', image: 'https://placehold.co/600x400/1e293b/64ffda?text=Tailwind+Mastery', link: '#' },
    { title: 'Mastering Tailwind CSS', summary: 'Utility-first CSS strategies for scalable apps.', image: 'https://placehold.co/600x400/1e293b/64ffda?text=Tailwind+Mastery', link: '#' },
    { title: 'Web Performance', summary: 'Optimizing load times and runtime performance.', image: 'https://placehold.co/600x400/1e293b/64ffda?text=Performance', link: '#' }
  ];
}
