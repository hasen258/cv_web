import { Component, ElementRef, OnDestroy, AfterViewInit, ViewChild } from '@angular/core';
import NET from 'vanta/dist/vanta.net.min';
import * as THREE from 'three';

@Component({
  selector: 'app-introduction',
  standalone: true,
  imports: [],
  templateUrl: './introduction.component.html',
  styleUrl: './introduction.component.scss'
})
export class IntroductionComponent implements AfterViewInit, OnDestroy {

  @ViewChild('vanta', { static: true }) vantaRef!: ElementRef;
  vantaEffect: any;

   ngAfterViewInit(): void {
    this.vantaEffect = NET({
  el: this.vantaRef.nativeElement,
  mouseControls: true,
  touchControls: true,
  gyroControls: false,
  minHeight: 200.00,
  minWidth: 200.00,
  scale: 1.00,
  scaleMobile: 1.00
});
  }

  ngOnDestroy() {
    if (this.vantaEffect) {
      this.vantaEffect.destroy();
    }
  }
}
