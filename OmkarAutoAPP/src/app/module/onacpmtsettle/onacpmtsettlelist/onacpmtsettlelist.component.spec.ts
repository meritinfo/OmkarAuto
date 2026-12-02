import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OnacpmtsettlelistComponent } from './onacpmtsettlelist.component';

describe('OnacpmtsettlelistComponent', () => {
  let component: OnacpmtsettlelistComponent;
  let fixture: ComponentFixture<OnacpmtsettlelistComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ OnacpmtsettlelistComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OnacpmtsettlelistComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
