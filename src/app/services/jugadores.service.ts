import { Injectable,signal } from '@angular/core';
import { Jugador } from '../models/jugador';
@Injectable({
  providedIn: 'root'
})
export class JugadoresService {
  
  // Lista de todos los jugadores del equipo
 private _jugadores = signal<Jugador[]>([
    { codigo: 'JUG-0001', nombre: 'Marc Vidal',     dorsal: 1,  edad: 27, posicion: 'Portero',        estado: 'Disponible' },
    { codigo: 'JUG-0002', nombre: 'Joan Riera',     dorsal: 2,  edad: 24, posicion: 'Defensa',        estado: 'Disponible' },
    { codigo: 'JUG-0003', nombre: 'Toni Ferrer',    dorsal: 3,  edad: 29, posicion: 'Defensa',        estado: 'Sancionado' },
    { codigo: 'JUG-0004', nombre: 'Biel Mas',       dorsal: 4,  edad: 22, posicion: 'Defensa',        estado: 'Disponible' },
    { codigo: 'JUG-0005', nombre: 'Sergi Pons',     dorsal: 5,  edad: 31, posicion: 'Defensa',        estado: 'Disponible' },
    { codigo: 'JUG-0006', nombre: 'Iván Roca',      dorsal: 6,  edad: 26, posicion: 'Centrocampista', estado: 'Disponible' },
    { codigo: 'JUG-0007', nombre: 'Nico Serra',     dorsal: 7,  edad: 20, posicion: 'Delantero',      estado: 'Disponible' },
    { codigo: 'JUG-0008', nombre: 'Pablo García',   dorsal: 8,  edad: 23, posicion: 'Centrocampista', estado: 'Disponible' },
    { codigo: 'JUG-0009', nombre: 'Lucas Martín',   dorsal: 9,  edad: 28, posicion: 'Delantero',      estado: 'Disponible' },
    { codigo: 'JUG-0010', nombre: 'Gabri Colom',    dorsal: 10, edad: 25, posicion: 'Centrocampista', estado: 'Disponible' },
    { codigo: 'JUG-0011', nombre: 'Álex Torres',    dorsal: 11, edad: 30, posicion: 'Delantero',      estado: 'Lesionado' },
    { codigo: 'JUG-0012', nombre: 'Pere Llull',     dorsal: 13, edad: 19, posicion: 'Portero',        estado: 'Disponible' },
  ]);
  
  jugadores = this._jugadores.asReadonly();

  // Verifica si existe un jugador con el código dado
  existeCodigo(codigo: string): boolean {
    return this._jugadores().some(jugador => jugador.codigo === codigo);
  }
  // Verifica si existe un jugador con el dorsal dado
  existeDorsal(dorsal: number): boolean {
  return this._jugadores().some(j => j.dorsal === dorsal);
}

  // Añade un nuevo jugador a la lista
  anadirJugador(jugador: Jugador): void {
    this._jugadores.update(jugadores => [...jugadores, jugador]);
  }

  // Elimina un jugador de la lista por su código
  eliminarJugador(codigo: string): void {
    this._jugadores.update(jugadores => jugadores.filter(jugador => jugador.codigo !== codigo));
  }

  constructor() { }
}
