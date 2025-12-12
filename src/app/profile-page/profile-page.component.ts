import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../shared/services/api.service';
import { IntroductionComponent } from '../introduction/introduction.component';
import { BlogComponent } from '../blog/blog.component';
import { ProjectComponent } from '../project/project.component';

import { LoadingSpinnerComponent } from '../shared/loading-spinner/loading-spinner.component';

@Component({
  selector: 'app-profile-page',
  imports: [CommonModule, IntroductionComponent, BlogComponent, ProjectComponent, LoadingSpinnerComponent],
  templateUrl: './profile-page.component.html',
  styleUrl: './profile-page.component.scss'
})
export class ProfilePageComponent implements OnInit {
  projects: any[] = [];
  blogs: any[] = [];

  constructor(private apiService: ApiService) { }

  ngOnInit() {
    this.apiService.getProjects().subscribe({
      next: (data) => {
        this.projects = data.map(p => ({
          ...p,
          title: p.name,
          image: p.image || 'https://placehold.co/600x400/233554/64ffda?text=Project',
          tags: p.tags || ['Angular', 'Spring Boot']
        }));
      },
      error: (err) => console.error(err)
    });

    this.apiService.getBlogs().subscribe({
      next: (data) => {
        this.blogs = data.map(b => ({
          ...b,
          image: b.image || 'https://placehold.co/600x400/1e293b/64ffda?text=Blog',
          summary: b.summary || b.content.substring(0, 100) + '...',
          link: '#'
        }));
      },
      error: (err) => console.error(err)
    });
  }
}
