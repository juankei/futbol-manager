import { Component, Input } from '@angular/core';
import { Partido } from '../../models/partido';

@Component({
  selector: 'app-partido-card',
  standalone: true,
  templateUrl: './partido-card.component.html',
  styleUrl: './partido-card.component.css',
})
export class PartidoCardComponent {
  // Componente que representa una tarjeta de partido
  @Input({ required: true }) partido!: Partido;
  // Nombre del equipo local y visitante basado en la condición del partido
  readonly equipo = 'Inter Mitentes FC';
  
  // Devuelve el nombre del equipo local
  get local(): string {
    return this.partido.condicion === 'Local' ? this.equipo : this.partido.rival;
  }
  // Devuelve el nombre del equipo visitante
  get visitante(): string {
    return this.partido.condicion === 'Local' ? this.partido.rival : this.equipo;
  }
}