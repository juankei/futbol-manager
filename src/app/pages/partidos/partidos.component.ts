import { Component, inject } from '@angular/core';
import { PartidosService } from '../../services/partidos.service';
import { PartidoCardComponent } from '../../components/partido-card/partido-card.component';

@Component({
  selector: 'app-partidos',
  standalone: true,
  imports: [PartidoCardComponent],
  templateUrl: './partidos.component.html',
  styleUrl: './partidos.component.css',
})
export class PartidosComponent {
  // Servicio de partidos
  private partidosService = inject(PartidosService);
  // Lista de partidos
  partidos = this.partidosService.partidos;
}