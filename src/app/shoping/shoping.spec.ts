import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Shoping } from './shoping';

describe('Shoping', () => {
  let component: Shoping;
  let fixture: ComponentFixture<Shoping>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Shoping]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Shoping);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
