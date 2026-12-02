import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FleetloadentryupdateComponent } from './fleetloadentryupdate.component';

describe('FleetloadentryupdateComponent', () => {
  let component: FleetloadentryupdateComponent;
  let fixture: ComponentFixture<FleetloadentryupdateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FleetloadentryupdateComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FleetloadentryupdateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
