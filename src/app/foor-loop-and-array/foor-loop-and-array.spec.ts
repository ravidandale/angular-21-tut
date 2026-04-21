import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FoorLoopAndArray } from './foor-loop-and-array';

describe('FoorLoopAndArray', () => {
  let component: FoorLoopAndArray;
  let fixture: ComponentFixture<FoorLoopAndArray>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FoorLoopAndArray],
    }).compileComponents();

    fixture = TestBed.createComponent(FoorLoopAndArray);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
