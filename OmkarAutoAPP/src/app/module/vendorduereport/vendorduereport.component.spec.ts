import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VendorduereportComponent } from './vendorduereport.component';

describe('VendorduereportComponent', () => {
  let component: VendorduereportComponent;
  let fixture: ComponentFixture<VendorduereportComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ VendorduereportComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VendorduereportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
