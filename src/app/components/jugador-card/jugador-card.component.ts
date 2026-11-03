import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Jugador } from '../../models/jugador';

@Component({
  selector: 'app-jugador-card',
  standalone: true,
  templateUrl: './jugador-card.component.html',
  styleUrls: ['./jugador-card.component.css'],
})
export class JugadorCardComponent {
  @Input({ required: true }) jugador!: Jugador;
  @Output() convocar = new EventEmitter<Jugador>();
  @Output() eliminar = new EventEmitter<Jugador>();

  get claseEstado(): string {
    return 'estado-' + this.jugador.estado.toLowerCase();
  }
}