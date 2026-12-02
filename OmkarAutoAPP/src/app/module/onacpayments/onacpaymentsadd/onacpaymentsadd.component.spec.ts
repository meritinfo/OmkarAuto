import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OnacpaymentsaddComponent } from './onacpaymentsadd.component';

describe('OnacpaymentsaddComponent', () => {
  let component: OnacpaymentsaddComponent;
  let fixture: ComponentFixture<OnacpaymentsaddComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ OnacpaymentsaddComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OnacpaymentsaddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
