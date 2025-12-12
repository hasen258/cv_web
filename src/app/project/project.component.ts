import { Component, Injector, OnInit, Input } from '@angular/core';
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
export class ProjectComponent implements OnInit {
  @Input() projects: any[] = [];

  constructor(
    private overlay: Overlay,
    private injector: Injector
  ) { }

  ngOnInit() {
  }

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
