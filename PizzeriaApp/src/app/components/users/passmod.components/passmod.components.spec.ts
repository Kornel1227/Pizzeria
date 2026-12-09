import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PassmodComponents } from './passmod.components';

describe('PassmodComponents', () => {
  let component: PassmodComponents;
  let fixture: ComponentFixture<PassmodComponents>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PassmodComponents],
    }).compileComponents();

    fixture = TestBed.createComponent(PassmodComponents);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
