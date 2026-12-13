// Posibles posiciones de un jugador
export type Posicion = 'Portero' | 'Defensa' | 'Centrocampista' | 'Delantero';
// Posibles estados de un jugador
export type Estado = 'Disponible' | 'Lesionado' | 'Sancionado';
// Modelo que representa a un jugador del equipo
export interface Jugador {
  codigo: string;
  nombre: string;
  dorsal: number;
  edad: number;
  posicion: Posicion;
  estado: Estado;
  foto?: string;
}