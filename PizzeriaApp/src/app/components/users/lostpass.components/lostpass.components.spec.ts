import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LostpassComponents } from './lostpass.components';

describe('LostpassComponents', () => {
  let component: LostpassComponents;
  let fixture: ComponentFixture<LostpassComponents>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LostpassComponents],
    }).compileComponents();

    fixture = TestBed.createComponent(LostpassComponents);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
