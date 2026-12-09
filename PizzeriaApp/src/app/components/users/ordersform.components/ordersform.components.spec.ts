import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OrdersformComponents } from './ordersform.components';

describe('OrdersformComponents', () => {
  let component: OrdersformComponents;
  let fixture: ComponentFixture<OrdersformComponents>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OrdersformComponents],
    }).compileComponents();

    fixture = TestBed.createComponent(OrdersformComponents);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
