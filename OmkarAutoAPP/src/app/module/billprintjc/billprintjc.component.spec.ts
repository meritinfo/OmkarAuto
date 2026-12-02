import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BillprintjcComponent } from './billprintjc.component';

describe('BillprintjcComponent', () => {
  let component: BillprintjcComponent;
  let fixture: ComponentFixture<BillprintjcComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ BillprintjcComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BillprintjcComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
