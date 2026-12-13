import { Injectable, signal } from '@angular/core';
import { Partido } from '../models/partido';

@Injectable({ providedIn: 'root' })
export class PartidosService {
  // Lista de todos los partidos del equipo
  private _partidos = signal<Partido[]>([
    { rival: 'CD Manacor',     fecha: '20/09/2026', competicion: 'Liga', condicion: 'Visitante', estado: 'Finalizado', resultado: '1 - 2' },
    { rival: 'Real Inca',      fecha: '04/10/2026', competicion: 'Liga', condicion: 'Local',     estado: 'Finalizado', resultado: '2 - 0' },
    { rival: 'Sóller FC',      fecha: '18/10/2026', competicion: 'Copa', condicion: 'Local',     estado: 'Finalizado', resultado: '3 - 1' },
    { rival: 'Unión Balear',   fecha: '02/12/2026', hora: '18:00', competicion: 'Liga', condicion: 'Local',     estado: 'Pendiente' },
    { rival: 'Atlético Palma', fecha: '04/12/2026', hora: '20:30', competicion: 'Liga', condicion: 'Visitante', estado: 'Pendiente' },
    { rival: 'Ibiza Sport',    fecha: '16/12/2026', hora: '17:00', competicion: 'Copa', condicion: 'Visitante', estado: 'Pendiente' },
  ]);

  partidos = this._partidos.asReadonly();

  // Devuelve el próximo partido pendiente
  proximoPartido(): Partido | undefined {
    return this._partidos().find(p => p.estado === 'Pendiente');
  }
}