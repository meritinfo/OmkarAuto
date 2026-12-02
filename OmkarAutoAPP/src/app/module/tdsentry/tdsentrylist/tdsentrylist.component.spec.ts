import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TdsentrylistComponent } from './tdsentrylist.component';

describe('TdsentrylistComponent', () => {
  let component: TdsentrylistComponent;
  let fixture: ComponentFixture<TdsentrylistComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TdsentrylistComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TdsentrylistComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
