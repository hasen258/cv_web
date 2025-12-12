import { Component, ElementRef, OnDestroy, AfterViewInit, ViewChild } from '@angular/core';
import BIRDS from 'vanta/dist/vanta.birds.min';
import * as THREE from 'three';

@Component({
  selector: 'app-introduction',
  standalone: true,
  templateUrl: './introduction.component.html',
  styleUrl: './introduction.component.scss'
})
export class IntroductionComponent implements AfterViewInit, OnDestroy {

  @ViewChild('vanta', { static: true }) vantaRef!: ElementRef;
  vantaEffect: any;

  ngAfterViewInit(): void {
    this.vantaEffect = BIRDS({
      el: this.vantaRef.nativeElement,
      THREE,   // REQUIRED for Birds
      mouseControls: true,
      touchControls: true,
      gyroControls: false,

      minHeight: 200,
      minWidth: 200,
      scale: 1.0,
      scaleMobile: 1.0,

      // Colors must be valid 6-digit hex
      color1: 0x00a7ff,
      color2: 0xff8800,

      birdSize: 1,
      quantity: 4
    });
  }

  ngOnDestroy() {
    if (this.vantaEffect) {
      this.vantaEffect.destroy();
    }
  }
}
