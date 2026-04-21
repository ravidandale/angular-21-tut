import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PipesAndCustomPipes } from './pipes-and-custom-pipes';

describe('PipesAndCustomPipes', () => {
  let component: PipesAndCustomPipes;
  let fixture: ComponentFixture<PipesAndCustomPipes>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PipesAndCustomPipes],
    }).compileComponents();

    fixture = TestBed.createComponent(PipesAndCustomPipes);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
