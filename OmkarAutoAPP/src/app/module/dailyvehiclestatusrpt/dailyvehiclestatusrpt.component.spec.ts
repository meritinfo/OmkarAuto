import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DailyvehiclestatusrptComponent } from './dailyvehiclestatusrpt.component';

describe('DailyvehiclestatusrptComponent', () => {
  let component: DailyvehiclestatusrptComponent;
  let fixture: ComponentFixture<DailyvehiclestatusrptComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DailyvehiclestatusrptComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DailyvehiclestatusrptComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
