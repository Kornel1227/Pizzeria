import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PizzasComponents } from './pizzas.components';

describe('PizzasComponents', () => {
  let component: PizzasComponents;
  let fixture: ComponentFixture<PizzasComponents>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PizzasComponents],
    }).compileComponents();

    fixture = TestBed.createComponent(PizzasComponents);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
