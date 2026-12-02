import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TarmasterlistComponent } from './tarmasterlist.component';

describe('TarmasterlistComponent', () => {
  let component: TarmasterlistComponent;
  let fixture: ComponentFixture<TarmasterlistComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TarmasterlistComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TarmasterlistComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
