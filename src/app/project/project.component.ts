import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProjectCardComponent } from './project-card/project-card.component';

@Component({
  selector: 'app-project',
  standalone: true,
  imports: [CommonModule, ProjectCardComponent],
  templateUrl: './project.component.html',
  styleUrl: './project.component.scss'
})
export class ProjectComponent {
  projects = [
    { title: 'E-Commerce Dashboard', description: 'A comprehensive dashboard for managing online stores.', image: 'https://placehold.co/600x400/233554/64ffda?text=Dashboard', tags: ['Angular', 'NgRx', 'Chart.js'] },
    { title: 'Social Media App', description: 'Real-time social networking platform.', image: 'https://placehold.co/600x400/233554/64ffda?text=Social+App', tags: ['Angular', 'Firebase', 'Tailwind'] },
    { title: 'Portfolio Generator', description: 'Tool to build portfolios instantly.', image: 'https://placehold.co/600x400/233554/64ffda?text=Portfolio', tags: ['Angular', 'Material', 'Node.js'] }
  ];
}
