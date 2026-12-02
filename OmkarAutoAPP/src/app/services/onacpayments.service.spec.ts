import { TestBed } from '@angular/core/testing';

import { OnacpaymentsService } from './onacpayments.service';

describe('OnacpaymentsService', () => {
  let service: OnacpaymentsService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(OnacpaymentsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
