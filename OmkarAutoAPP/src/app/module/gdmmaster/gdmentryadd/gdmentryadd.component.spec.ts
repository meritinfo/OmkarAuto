import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GdmentryaddComponent } from './gdmentryadd.component';

describe('GdmentryaddComponent', () => {
  let component: GdmentryaddComponent;
  let fixture: ComponentFixture<GdmentryaddComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ GdmentryaddComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GdmentryaddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
