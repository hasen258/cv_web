import { Component, Injector } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BlogCardComponent } from './blog-card/blog-card.component';
import { Overlay, OverlayModule, OverlayRef } from '@angular/cdk/overlay';
import { ComponentPortal } from '@angular/cdk/portal';
import { DETAILS_DATA } from '../shared/details/details.token';
import { DetailsComponent } from '../shared/details/details.component';

@Component({
  selector: 'app-blog',
  standalone: true,
  imports: [CommonModule, BlogCardComponent, OverlayModule],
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
    { title: 'Web Performance', summary: 'Optimizing load times and runtime performance.', image: 'https://placehold.co/600x400/1e293b/64ffda?text=Performance', link: '#' },
    
    { title: 'Web Performance', summary: 'Optimizing load times and runtime performance.', image: 'https://placehold.co/600x400/1e293b/64ffda?text=Performance', link: '#' },
    { title: 'Web Performance', summary: 'Optimizing load times and runtime performance.', image: 'https://placehold.co/600x400/1e293b/64ffda?text=Performance', link: '#' }

  ];

  constructor(private overlay: Overlay, private injector: Injector) { }

  openBlogDetails(blog: any) {
    const overlayRef = this.overlay.create({
      hasBackdrop: true,
      backdropClass: 'cdk-overlay-dark-backdrop',
      width: '50%',
      positionStrategy: this.overlay.position().global().centerHorizontally().centerVertically()
    });

    const injector = Injector.create({
      parent: this.injector,
      providers: [
        { provide: DETAILS_DATA, useValue: blog },
        { provide: OverlayRef, useValue: overlayRef }
      ]
    });

    const portal = new ComponentPortal(DetailsComponent, null, injector);
    overlayRef.attach(portal);

    overlayRef.backdropClick().subscribe(() => overlayRef.dispose());
  }
}
