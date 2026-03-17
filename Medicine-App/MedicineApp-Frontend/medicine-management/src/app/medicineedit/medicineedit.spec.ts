import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Medicineedit } from './medicineedit';

describe('Medicineedit', () => {
  let component: Medicineedit;
  let fixture: ComponentFixture<Medicineedit>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Medicineedit],
    }).compileComponents();

    fixture = TestBed.createComponent(Medicineedit);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
