import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Incrire } from './incrire';

describe('Incrire', () => {
  let component: Incrire;
  let fixture: ComponentFixture<Incrire>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Incrire]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Incrire);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
