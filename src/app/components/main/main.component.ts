import { OffresSectionComponent } from './../offres-section/offres-section.component';
import { NavbarComponent } from './../../components/navbar/navbar.component';
import { Component } from '@angular/core';
import { ContactUsComponent } from "../contact-us/contact-us.component";

@Component({
  selector: 'app-main',
  standalone: true,
  imports: [NavbarComponent, OffresSectionComponent, ContactUsComponent],
  templateUrl: './main.component.html',
  styleUrl: './main.component.scss'
})
export class MainComponent {

}
