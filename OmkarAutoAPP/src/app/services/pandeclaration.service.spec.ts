import { TestBed } from '@angular/core/testing';

import { PandeclarationService } from './pandeclaration.service';

describe('PandeclarationService', () => {
  let service: PandeclarationService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PandeclarationService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
