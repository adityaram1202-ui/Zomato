import { ComponentFixture, TestBed } from '@angular/core/testing';

import { APIInt } from './api-int';

describe('APIInt', () => {
  let component: APIInt;
  let fixture: ComponentFixture<APIInt>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [APIInt],
    }).compileComponents();

    fixture = TestBed.createComponent(APIInt);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
