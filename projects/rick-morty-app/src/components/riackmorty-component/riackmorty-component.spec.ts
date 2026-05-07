import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RiackmortyComponent } from './riackmorty-component';

describe('RiackmortyComponent', () => {
  let component: RiackmortyComponent;
  let fixture: ComponentFixture<RiackmortyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RiackmortyComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(RiackmortyComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
