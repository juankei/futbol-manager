import { Injectable, computed, signal } from '@angular/core';
import { Jugador } from '../models/jugador';

@Injectable({ providedIn: 'root' })
export class ConvocatoriaService {
  readonly MAX = 18;

  private _convocados = signal<Jugador[]>([]);
  convocados = this._convocados.asReadonly();
  total = computed(() => this._convocados().length);

  convocar(jugador: Jugador): string | null {
    if (jugador.estado !== 'Disponible') {
      return `${jugador.nombre} no está disponible (${jugador.estado.toLowerCase()})`;
    }
    if (this.estaConvocado(jugador.codigo)) {
      return `${jugador.nombre} ya está convocado`;
    }
    if (this._convocados().length >= this.MAX) {
      return `La convocatoria está completa (${this.MAX} jugadores)`;
    }
    this._convocados.update(lista => [...lista, jugador]);
    return null;
  }

  retirar(codigo: string): void {
    this._convocados.update(lista => lista.filter(j => j.codigo !== codigo));
  }

  estaConvocado(codigo: string): boolean {
    return this._convocados().some(j => j.codigo === codigo);
  }
}