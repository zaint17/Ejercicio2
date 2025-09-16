import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TurnoTarde } from './turno-tarde';

describe('TurnoTarde', () => {
  let component: TurnoTarde;
  let fixture: ComponentFixture<TurnoTarde>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TurnoTarde]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TurnoTarde);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
