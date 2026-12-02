import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LoadmemoregrptComponent } from './loadmemoregrpt.component';

describe('LoadmemoregrptComponent', () => {
  let component: LoadmemoregrptComponent;
  let fixture: ComponentFixture<LoadmemoregrptComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ LoadmemoregrptComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LoadmemoregrptComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
