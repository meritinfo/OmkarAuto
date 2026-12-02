import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LorryhirebankstatusupdateComponent } from './lorryhirebankstatusupdate.component';

describe('LorryhirebankstatusupdateComponent', () => {
  let component: LorryhirebankstatusupdateComponent;
  let fixture: ComponentFixture<LorryhirebankstatusupdateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ LorryhirebankstatusupdateComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LorryhirebankstatusupdateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
