import { Component, Input } from '@angular/core';
import { Partido } from '../../models/partido';

@Component({
  selector: 'app-partido-card',
  standalone: true,
  templateUrl: './partido-card.component.html',
  styleUrl: './partido-card.component.css',
})
export class PartidoCardComponent {
  @Input({ required: true }) partido!: Partido;

  readonly equipo = 'Mallorca City FC';

  get local(): string {
    return this.partido.condicion === 'Local' ? this.equipo : this.partido.rival;
  }

  get visitante(): string {
    return this.partido.condicion === 'Local' ? this.partido.rival : this.equipo;
  }
}