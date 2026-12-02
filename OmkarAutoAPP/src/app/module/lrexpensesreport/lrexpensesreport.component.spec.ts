import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LrexpensesreportComponent } from './lrexpensesreport.component';

describe('LrexpensesreportComponent', () => {
  let component: LrexpensesreportComponent;
  let fixture: ComponentFixture<LrexpensesreportComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ LrexpensesreportComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LrexpensesreportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
