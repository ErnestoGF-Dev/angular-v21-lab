import { TestBed } from '@angular/core/testing';

import { Rickandmortyapi } from './rickandmortyapi';

describe('Rickandmortyapi', () => {
  let service: Rickandmortyapi;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Rickandmortyapi);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
