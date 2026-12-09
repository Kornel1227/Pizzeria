import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FilterComponents } from './filter.components';

describe('FilterComponents', () => {
  let component: FilterComponents;
  let fixture: ComponentFixture<FilterComponents>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FilterComponents],
    }).compileComponents();

    fixture = TestBed.createComponent(FilterComponents);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
