import { Component } from '@angular/core';
import { IntroductionComponent } from '../introduction/introduction.component';
import { BlogComponent } from '../blog/blog.component';
import { ProjectComponent } from '../project/project.component';

import { LoadingSpinnerComponent } from '../shared/loading-spinner/loading-spinner.component';

@Component({
  selector: 'app-profile-page',
  imports: [IntroductionComponent, BlogComponent, ProjectComponent, LoadingSpinnerComponent],
  templateUrl: './profile-page.component.html',
  styleUrl: './profile-page.component.scss'
})
export class ProfilePageComponent {

}
