import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OrdersComponents } from './orders.components';

describe('OrdersComponents', () => {
  let component: OrdersComponents;
  let fixture: ComponentFixture<OrdersComponents>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OrdersComponents],
    }).compileComponents();

    fixture = TestBed.createComponent(OrdersComponents);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
