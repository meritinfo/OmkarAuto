import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DocumentreindexComponent } from './documentreindex.component';

describe('DocumentreindexComponent', () => {
  let component: DocumentreindexComponent;
  let fixture: ComponentFixture<DocumentreindexComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DocumentreindexComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DocumentreindexComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
