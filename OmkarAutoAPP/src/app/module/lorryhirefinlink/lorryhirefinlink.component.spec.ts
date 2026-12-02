import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LorryhirefinlinkComponent } from './lorryhirefinlink.component';

describe('LorryhirefinlinkComponent', () => {
  let component: LorryhirefinlinkComponent;
  let fixture: ComponentFixture<LorryhirefinlinkComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ LorryhirefinlinkComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LorryhirefinlinkComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
