import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DyanamicStyling } from './dyanamic-styling';

describe('DyanamicStyling', () => {
  let component: DyanamicStyling;
  let fixture: ComponentFixture<DyanamicStyling>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DyanamicStyling],
    }).compileComponents();

    fixture = TestBed.createComponent(DyanamicStyling);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
