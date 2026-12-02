import { TestBed } from '@angular/core/testing';

import { TdspayableentryService } from './tdspayableentry.service';

describe('TdspayableentryService', () => {
  let service: TdspayableentryService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TdspayableentryService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
