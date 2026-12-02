import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConfigfiscalyearlistComponent } from './configfiscalyearlist.component';

describe('ConfigfiscalyearlistComponent', () => {
  let component: ConfigfiscalyearlistComponent;
  let fixture: ComponentFixture<ConfigfiscalyearlistComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ConfigfiscalyearlistComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ConfigfiscalyearlistComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
