import { CommonModule } from '@angular/common';
import {  Component } from '@angular/core';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
declare var particlesJS: any;
import { isPlatformBrowser } from '@angular/common';
import { AfterViewInit, Inject, PLATFORM_ID } from '@angular/core';
@Component({
  selector: 'app-offres-section',
  standalone: true,
  imports: [TranslateModule,CommonModule],
  templateUrl: './offres-section.component.html',
  styleUrl: './offres-section.component.scss'
})
export class OffresSectionComponent implements AfterViewInit{
  constructor(private translate: TranslateService,@Inject(PLATFORM_ID) private platformId: Object){
    console.log(this.offers)
  }
  ngAfterViewInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.loadParticlesScript().then(() => {
        particlesJS.load('particles-js', 'assets/particles.json', () => {
          console.log('Particles.js config loaded.');
        });
      });
    }
  }
  offers = [
    {
      title: 'OFFERS.PACK1.TITLE',
      subtitle: 'OFFERS.PACK1.SUBTITLE',
      points: [
        'OFFERS.PACK1.POINT1',
        'OFFERS.PACK1.POINT2',
        'OFFERS.PACK1.POINT3',
        'OFFERS.PACK1.POINT4',
        'OFFERS.PACK1.POINT5'
      ],
      delivery: 'OFFERS.PACK1.DELIVERY'
    },
    {
      title: 'OFFERS.PACK2.TITLE',
      subtitle: 'OFFERS.PACK2.SUBTITLE',
      points: [
        'OFFERS.PACK2.POINT1',
        'OFFERS.PACK2.POINT2',
        'OFFERS.PACK2.POINT3',
        'OFFERS.PACK2.POINT4',
        'OFFERS.PACK2.POINT5'
      ],
      delivery: 'OFFERS.PACK2.DELIVERY'
    },
    {
      title: 'OFFERS.PACK3.TITLE',
      subtitle: 'OFFERS.PACK3.SUBTITLE',
      points: [
        'OFFERS.PACK3.POINT1',
        'OFFERS.PACK3.POINT2',
        'OFFERS.PACK3.POINT3',
        'OFFERS.PACK3.POINT4',
        'OFFERS.PACK3.POINT5'
      ],
      delivery: 'OFFERS.PACK3.DELIVERY'
    },
    {
      title: 'OFFERS.CUSTOM.TITLE',
      subtitle: '',
      points: [],
      delivery: 'OFFERS.CUSTOM.DELIVERY'
    }
  ];
  loadParticlesScript(): Promise<void> {
    return new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = 'https://cdn.jsdelivr.net/particles.js/2.0.0/particles.min.js';
      script.onload = () => resolve();
      script.onerror = () => reject('Failed to load particles.js');
      document.body.appendChild(script);
    });
  }
  scrollToSection(id: string) {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }
}
