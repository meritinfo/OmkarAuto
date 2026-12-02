import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VehiclestatusupdateComponent } from './vehiclestatusupdate.component';

describe('VehiclestatusupdateComponent', () => {
  let component: VehiclestatusupdateComponent;
  let fixture: ComponentFixture<VehiclestatusupdateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ VehiclestatusupdateComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VehiclestatusupdateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
