import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PizzalistComponents } from './pizzalist.components';

describe('PizzalistComponents', () => {
  let component: PizzalistComponents;
  let fixture: ComponentFixture<PizzalistComponents>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PizzalistComponents],
    }).compileComponents();

    fixture = TestBed.createComponent(PizzalistComponents);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
