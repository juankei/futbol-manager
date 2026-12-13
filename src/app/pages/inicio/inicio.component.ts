import { Component, inject } from '@angular/core';
import { JugadoresService } from '../../services/jugadores.service';
import { PartidosService } from '../../services/partidos.service';
import { ConvocatoriaService } from '../../services/convocatoria.service';

@Component({
  selector: 'app-inicio',
  standalone: true,
  templateUrl: './inicio.component.html',
  styleUrl: './inicio.component.css',
})
export class InicioComponent {
  // Servicio de jugadores
  private jugadoresService = inject(JugadoresService);
  // Servicio de partidos
  private partidosService = inject(PartidosService);
  // Servicio de convocatoria
  convocatoria = inject(ConvocatoriaService);
  // Nombre del club
  readonly club = 'Inter Mitentes FC';
  // Temporada actual
  readonly temporada = '2026/2027';
  // Lista de jugadores
  jugadores = this.jugadoresService.jugadores;

  // Próximo partido
  get proximo() {
    return this.partidosService.proximoPartido();
  }

  // Enfrentamiento del próximo partido
  get enfrentamiento(): string {
    // Obtiene el próximo partido
    const p = this.proximo;
    if (!p) return '';
    return p.condicion === 'Local' ? `${this.club} - ${p.rival}` : `${p.rival} - ${this.club}`;
  }
}