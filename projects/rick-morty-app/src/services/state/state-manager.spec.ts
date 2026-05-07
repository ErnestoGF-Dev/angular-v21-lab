import { TestBed } from '@angular/core/testing';

import { StateManager } from '../state/state-manager';

describe('StateManager', () => {
  let service: StateManager;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(StateManager);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
