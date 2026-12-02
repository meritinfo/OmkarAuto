import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConfigfiscalyearaddComponent } from './configfiscalyearadd.component';

describe('ConfigfiscalyearaddComponent', () => {
  let component: ConfigfiscalyearaddComponent;
  let fixture: ComponentFixture<ConfigfiscalyearaddComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ConfigfiscalyearaddComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ConfigfiscalyearaddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
