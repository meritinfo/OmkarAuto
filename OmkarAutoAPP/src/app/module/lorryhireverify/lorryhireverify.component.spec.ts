import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LorryhireverifyComponent } from './lorryhireverify.component';

describe('LorryhireverifyComponent', () => {
  let component: LorryhireverifyComponent;
  let fixture: ComponentFixture<LorryhireverifyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ LorryhireverifyComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LorryhireverifyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
