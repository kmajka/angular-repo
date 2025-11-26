import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Myscreen } from './myscreen';

describe('Myscreen', () => {
  let component: Myscreen;
  let fixture: ComponentFixture<Myscreen>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Myscreen]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Myscreen);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
