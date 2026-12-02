import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PandeclarationlistComponent } from './pandeclarationlist.component';

describe('PandeclarationlistComponent', () => {
  let component: PandeclarationlistComponent;
  let fixture: ComponentFixture<PandeclarationlistComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PandeclarationlistComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PandeclarationlistComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
