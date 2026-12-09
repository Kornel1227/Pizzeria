import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StatisticsComponents } from './statistics.components';

describe('StatisticsComponents', () => {
  let component: StatisticsComponents;
  let fixture: ComponentFixture<StatisticsComponents>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StatisticsComponents],
    }).compileComponents();

    fixture = TestBed.createComponent(StatisticsComponents);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
