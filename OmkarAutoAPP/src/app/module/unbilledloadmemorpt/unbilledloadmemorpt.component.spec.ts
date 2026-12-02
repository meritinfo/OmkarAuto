import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UnbilledloadmemorptComponent } from './unbilledloadmemorpt.component';

describe('UnbilledloadmemorptComponent', () => {
  let component: UnbilledloadmemorptComponent;
  let fixture: ComponentFixture<UnbilledloadmemorptComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ UnbilledloadmemorptComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UnbilledloadmemorptComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
