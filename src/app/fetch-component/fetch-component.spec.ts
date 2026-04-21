import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FetchComponent } from './fetch-component';

describe('FetchComponent', () => {
  let component: FetchComponent;
  let fixture: ComponentFixture<FetchComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FetchComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(FetchComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
