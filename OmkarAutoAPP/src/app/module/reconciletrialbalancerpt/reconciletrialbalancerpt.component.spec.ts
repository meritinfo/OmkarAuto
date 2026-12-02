import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReconciletrialbalancerptComponent } from './reconciletrialbalancerpt.component';

describe('ReconciletrialbalancerptComponent', () => {
  let component: ReconciletrialbalancerptComponent;
  let fixture: ComponentFixture<ReconciletrialbalancerptComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ReconciletrialbalancerptComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ReconciletrialbalancerptComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
