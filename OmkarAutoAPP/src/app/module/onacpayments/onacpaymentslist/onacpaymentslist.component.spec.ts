import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OnacpaymentslistComponent } from './onacpaymentslist.component';

describe('OnacpaymentslistComponent', () => {
  let component: OnacpaymentslistComponent;
  let fixture: ComponentFixture<OnacpaymentslistComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ OnacpaymentslistComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OnacpaymentslistComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
