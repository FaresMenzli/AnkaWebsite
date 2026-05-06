import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OffresSectionComponent } from './offres-section.component';

describe('OffresSectionComponent', () => {
  let component: OffresSectionComponent;
  let fixture: ComponentFixture<OffresSectionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OffresSectionComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(OffresSectionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
