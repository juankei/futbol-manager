import { Injectable, computed, signal } from '@angular/core';
import { Jugador } from '../models/jugador';

@Injectable({ providedIn: 'root' })
export class ConvocatoriaService {
  readonly MAX = 18;
  //Lista de jugadores convocados
  private _convocados = signal<Jugador[]>([]);
  // variable de solo lectura para los jugadores convocados
  convocados = this._convocados.asReadonly();
  // Computed property para el total de jugadores convocados
  total = computed(() => this._convocados().length);
  // Función para convocar a un jugador
  convocar(jugador: Jugador): string | null {
    // Verificar si el jugador está disponible
    if (jugador.estado !== 'Disponible') {
      return `${jugador.nombre} no está disponible (${jugador.estado.toLowerCase()})`;
    }
    // Verificar si el jugador ya está convocado
    if (this.estaConvocado(jugador.codigo)) {
      return `${jugador.nombre} ya está convocado`;
    }
    // Verificar si la convocatoria está completa
    if (this._convocados().length >= this.MAX) {
      return `La convocatoria está completa (${this.MAX} jugadores)`;
    }
    // Agregar al jugador a la lista de convocados
    this._convocados.update(lista => [...lista, jugador]);
    return null;
  }

  // Función para retirar a un jugador de la convocatoria
  retirar(codigo: string): void {
    this._convocados.update(lista => lista.filter(j => j.codigo !== codigo));
  }

  // Función para verificar si un jugador está convocado
  estaConvocado(codigo: string): boolean {
    return this._convocados().some(j => j.codigo === codigo);
  }
}