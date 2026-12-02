import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConsignmentparceladdComponent } from './consignmentparceladd.component';

describe('ConsignmentparceladdComponent', () => {
  let component: ConsignmentparceladdComponent;
  let fixture: ComponentFixture<ConsignmentparceladdComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ConsignmentparceladdComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ConsignmentparceladdComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
