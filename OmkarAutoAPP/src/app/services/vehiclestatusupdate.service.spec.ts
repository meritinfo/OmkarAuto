import { TestBed } from '@angular/core/testing';

import { VehiclestatusupdateService } from './vehiclestatusupdate.service';

describe('VehiclestatusupdateService', () => {
  let service: VehiclestatusupdateService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(VehiclestatusupdateService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
