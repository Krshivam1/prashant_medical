import { TestBed } from '@angular/core/testing';

import { MagnifyingGlassService } from './magnifying-glass.service';

describe('MagnifyingGlassService', () => {
  let service: MagnifyingGlassService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(MagnifyingGlassService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
