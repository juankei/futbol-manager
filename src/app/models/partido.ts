export interface Partido {
  rival: string;
  fecha: string;
  competicion: string;
  condicion: 'Local' | 'Visitante';
  estado: 'Pendiente' | 'Finalizado';
  resultado?: string;
}