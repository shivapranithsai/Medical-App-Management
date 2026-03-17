import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Medicineadd } from './medicineadd';

describe('Medicineadd', () => {
  let component: Medicineadd;
  let fixture: ComponentFixture<Medicineadd>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Medicineadd],
    }).compileComponents();

    fixture = TestBed.createComponent(Medicineadd);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
