import { ComponentFixture, TestBed } from '@angular/core/testing';

import { JournalrptComponent } from './journalrpt.component';

describe('JournalrptComponent', () => {
  let component: JournalrptComponent;
  let fixture: ComponentFixture<JournalrptComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ JournalrptComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(JournalrptComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
