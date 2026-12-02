import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChallanbtllistComponent } from './challanbtllist.component';

describe('ChallanbtllistComponent', () => {
  let component: ChallanbtllistComponent;
  let fixture: ComponentFixture<ChallanbtllistComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ChallanbtllistComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ChallanbtllistComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
