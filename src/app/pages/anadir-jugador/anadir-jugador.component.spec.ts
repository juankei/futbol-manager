import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AnadirJugadorComponent } from './anadir-jugador.component';

describe('AnadirJugadorComponent', () => {
  let component: AnadirJugadorComponent;
  let fixture: ComponentFixture<AnadirJugadorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AnadirJugadorComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AnadirJugadorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
