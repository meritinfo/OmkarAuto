import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VehiclestatuslistComponent } from './vehiclestatuslist.component';

describe('VehiclestatuslistComponent', () => {
  let component: VehiclestatuslistComponent;
  let fixture: ComponentFixture<VehiclestatuslistComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ VehiclestatuslistComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VehiclestatuslistComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
