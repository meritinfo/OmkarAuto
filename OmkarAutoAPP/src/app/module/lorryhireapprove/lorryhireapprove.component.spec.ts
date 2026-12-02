import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LorryhireapproveComponent } from './lorryhireapprove.component';

describe('LorryhireapproveComponent', () => {
  let component: LorryhireapproveComponent;
  let fixture: ComponentFixture<LorryhireapproveComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ LorryhireapproveComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LorryhireapproveComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
