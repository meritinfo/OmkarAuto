import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChallanbtladdComponent } from './challanbtladd.component';

describe('ChallanbtladdComponent', () => {
  let component: ChallanbtladdComponent;
  let fixture: ComponentFixture<ChallanbtladdComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ChallanbtladdComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ChallanbtladdComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
