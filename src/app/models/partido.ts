// Modelo que representa un partido del equipo
export interface Partido {
  rival: string;
  fecha: string;          
  hora?: string;          
  competicion: string;
  condicion: 'Local' | 'Visitante';
  estado: 'Pendiente' | 'Finalizado';
  resultado?: string;     
}