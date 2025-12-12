import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { DETAILS_DATA } from './details.token';
import { OverlayRef } from '@angular/cdk/overlay';

@Component({
  selector: 'app-details',
  standalone: true,
  imports: [CommonModule, MatButtonModule, MatIconModule],
  templateUrl: './details.component.html',
  styles: [`
    :host {
      display: contents;
    }
  `]
})
export class DetailsComponent {
  constructor(
    @Inject(DETAILS_DATA) public data: any,
    private overlayRef: OverlayRef
  ) { }

  close() {
    this.overlayRef.dispose();
  }
}
