import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PizzaformComponents } from './pizzaform.components';

describe('PizzaformComponents', () => {
  let component: PizzaformComponents;
  let fixture: ComponentFixture<PizzaformComponents>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PizzaformComponents],
    }).compileComponents();

    fixture = TestBed.createComponent(PizzaformComponents);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
