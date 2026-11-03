export type Posicion = 'Portero' | 'Defensa' | 'Centrocampista' | 'Delantero';
export type Estado = 'Disponible' | 'Lesionado' | 'Sancionado';

export interface Jugador {
  codigo: string;
  nombre: string;
  dorsal: number;
  edad: number;
  posicion: Posicion;
  estado: Estado;
}