import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ConvocatoriaService } from '../../services/convocatoria.service';
import { Posicion } from '../../models/jugador';

@Component({
  selector: 'app-convocatoria',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './convocatoria.component.html',
  styleUrl: './convocatoria.component.css',
})
export class ConvocatoriaComponent {
  // Servicio de convocatoria
  convocatoria = inject(ConvocatoriaService);
  // Indica si se deben agrupar los jugadores por posición
  agrupar = signal(true);
  // Lista de posiciones de los jugadores
  private posiciones: Posicion[] = ['Portero', 'Defensa', 'Centrocampista', 'Delantero'];
  // Etiquetas para cada posición
  readonly etiquetas: Record<Posicion, string> = {
    Portero: 'Porteros',
    Defensa: 'Defensas',
    Centrocampista: 'Centrocampistas',
    Delantero: 'Delanteros',
  };

  // Solo las posiciones que tienen al menos un convocado se incluyen en los grupos
  grupos = computed(() =>
    this.posiciones
      .map(p => ({
        posicion: p,
        jugadores: this.convocatoria.convocados().filter(j => j.posicion === p),
      }))
      .filter(g => g.jugadores.length > 0)
  );
  // Maneja el cambio del estado de agrupación por posición
  alCambiarAgrupar(evento: Event): void {
    this.agrupar.set((evento.target as HTMLInputElement).checked);
  }
}