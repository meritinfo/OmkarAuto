import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GdmentrylistComponent } from './gdmentrylist.component';

describe('GdmentrylistComponent', () => {
  let component: GdmentrylistComponent;
  let fixture: ComponentFixture<GdmentrylistComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ GdmentrylistComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GdmentrylistComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
