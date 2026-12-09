import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CartComponents } from './cart.components';

describe('CartComponents', () => {
  let component: CartComponents;
  let fixture: ComponentFixture<CartComponents>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CartComponents],
    }).compileComponents();

    fixture = TestBed.createComponent(CartComponents);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
