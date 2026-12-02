import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LoadmemoenquiryComponent } from './loadmemoenquiry.component';

describe('LoadmemoenquiryComponent', () => {
  let component: LoadmemoenquiryComponent;
  let fixture: ComponentFixture<LoadmemoenquiryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ LoadmemoenquiryComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LoadmemoenquiryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
