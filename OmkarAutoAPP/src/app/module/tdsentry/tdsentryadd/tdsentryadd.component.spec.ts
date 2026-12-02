import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TdsentryaddComponent } from './tdsentryadd.component';

describe('TdsentryaddComponent', () => {
  let component: TdsentryaddComponent;
  let fixture: ComponentFixture<TdsentryaddComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TdsentryaddComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TdsentryaddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
