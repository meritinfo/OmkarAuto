import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PeriodicalbusirptComponent } from './periodicalbusirpt.component';

describe('PeriodicalbusirptComponent', () => {
  let component: PeriodicalbusirptComponent;
  let fixture: ComponentFixture<PeriodicalbusirptComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PeriodicalbusirptComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PeriodicalbusirptComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
