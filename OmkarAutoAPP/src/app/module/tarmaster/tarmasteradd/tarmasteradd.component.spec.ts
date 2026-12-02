import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TarmasteraddComponent } from './tarmasteradd.component';

describe('TarmasteraddComponent', () => {
  let component: TarmasteraddComponent;
  let fixture: ComponentFixture<TarmasteraddComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TarmasteraddComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TarmasteraddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
