import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeldocrptComponent } from './deldocrpt.component';

describe('DeldocrptComponent', () => {
  let component: DeldocrptComponent;
  let fixture: ComponentFixture<DeldocrptComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DeldocrptComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DeldocrptComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
