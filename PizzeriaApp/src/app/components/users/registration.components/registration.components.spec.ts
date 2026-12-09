import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RegistrationComponents } from './registration.components';

describe('RegistrationComponents', () => {
  let component: RegistrationComponents;
  let fixture: ComponentFixture<RegistrationComponents>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RegistrationComponents],
    }).compileComponents();

    fixture = TestBed.createComponent(RegistrationComponents);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
