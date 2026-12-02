import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConsignmentparcellistComponent } from './consignmentparcellist.component';

describe('ConsignmentparcellistComponent', () => {
  let component: ConsignmentparcellistComponent;
  let fixture: ComponentFixture<ConsignmentparcellistComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ConsignmentparcellistComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ConsignmentparcellistComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
