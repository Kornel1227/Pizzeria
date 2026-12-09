import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OrderlistComponents } from './orderlist.components';

describe('OrderlistComponents', () => {
  let component: OrderlistComponents;
  let fixture: ComponentFixture<OrderlistComponents>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OrderlistComponents],
    }).compileComponents();

    fixture = TestBed.createComponent(OrderlistComponents);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
