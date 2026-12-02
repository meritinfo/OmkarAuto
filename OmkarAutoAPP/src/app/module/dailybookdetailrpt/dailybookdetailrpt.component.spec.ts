import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DailybookdetailrptComponent } from './dailybookdetailrpt.component';

describe('DailybookdetailrptComponent', () => {
  let component: DailybookdetailrptComponent;
  let fixture: ComponentFixture<DailybookdetailrptComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DailybookdetailrptComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DailybookdetailrptComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
