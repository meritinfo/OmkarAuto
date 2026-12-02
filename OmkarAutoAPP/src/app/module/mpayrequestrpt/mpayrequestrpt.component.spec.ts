import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MpayrequestrptComponent } from './mpayrequestrpt.component';

describe('MpayrequestrptComponent', () => {
  let component: MpayrequestrptComponent;
  let fixture: ComponentFixture<MpayrequestrptComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MpayrequestrptComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MpayrequestrptComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
