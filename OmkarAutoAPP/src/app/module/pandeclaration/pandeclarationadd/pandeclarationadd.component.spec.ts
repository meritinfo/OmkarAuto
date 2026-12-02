import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PandeclarationaddComponent } from './pandeclarationadd.component';

describe('PandeclarationaddComponent', () => {
  let component: PandeclarationaddComponent;
  let fixture: ComponentFixture<PandeclarationaddComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PandeclarationaddComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PandeclarationaddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
