import { Component, Injector } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProjectCardComponent } from './project-card/project-card.component';
import { Overlay, OverlayModule, OverlayRef } from '@angular/cdk/overlay';
import { ComponentPortal } from '@angular/cdk/portal';
import { DETAILS_DATA } from '../shared/details/details.token';
import { DetailsComponent } from '../shared/details/details.component';

@Component({
  selector: 'app-project',
  standalone: true,
  imports: [CommonModule, ProjectCardComponent, OverlayModule],
  templateUrl: './project.component.html',
  styleUrl: './project.component.scss'
})
export class ProjectComponent {
  projects = [
    { title: 'E-Commerce Dashboard', description: 'A comprehensive dashboard for managing online stores.', image: 'https://placehold.co/600x400/233554/64ffda?text=Dashboard', tags: ['Angular', 'NgRx', 'Chart.js'] },
    { title: 'Social Media App', description: 'Real-time social networking platform.', image: 'https://placehold.co/600x400/233554/64ffda?text=Social+App', tags: ['Angular', 'Firebase', 'Tailwind'] },
    { title: 'Portfolio Generator', description: 'Tool to build portfolios instantly.', image: 'https://placehold.co/600x400/233554/64ffda?text=Portfolio', tags: ['Angular', 'Material', 'Node.js'] }
  ];

  constructor(private overlay: Overlay, private injector: Injector) { }

  openProjectDetails(project: any) {
    const overlayRef = this.overlay.create({
      hasBackdrop: true,
      backdropClass: 'cdk-overlay-dark-backdrop',
      width: '50%',
      positionStrategy: this.overlay.position().global().centerHorizontally().centerVertically()
    });

    const injector = Injector.create({
      parent: this.injector,
      providers: [
        { provide: DETAILS_DATA, useValue: project },
        { provide: OverlayRef, useValue: overlayRef }
      ]
    });

    const portal = new ComponentPortal(DetailsComponent, null, injector);
    overlayRef.attach(portal);

    overlayRef.backdropClick().subscribe(() => overlayRef.dispose());
  }
}
