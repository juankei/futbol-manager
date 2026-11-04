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
  private jugadoresService = inject(JugadoresService);
  private partidosService = inject(PartidosService);
  convocatoria = inject(ConvocatoriaService);

  readonly club = '???';
  readonly temporada = '2026/2027';

  jugadores = this.jugadoresService.jugadores;

  get proximo() {
    return this.partidosService.proximoPartido();
  }

  get enfrentamiento(): string {
    const p = this.proximo;
    if (!p) return '';
    return p.condicion === 'Local' ? `${this.club} - ${p.rival}` : `${p.rival} - ${this.club}`;
  }
}