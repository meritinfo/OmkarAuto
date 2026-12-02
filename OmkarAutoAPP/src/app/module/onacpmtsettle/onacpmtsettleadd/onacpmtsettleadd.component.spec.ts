import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OnacpmtsettleaddComponent } from './onacpmtsettleadd.component';

describe('OnacpmtsettleaddComponent', () => {
  let component: OnacpmtsettleaddComponent;
  let fixture: ComponentFixture<OnacpmtsettleaddComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ OnacpmtsettleaddComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OnacpmtsettleaddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
