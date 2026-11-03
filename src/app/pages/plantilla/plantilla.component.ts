import { Component, inject } from '@angular/core';
import { JugadoresService } from '../../services/jugadores.service';

@Component({
  selector: 'app-plantilla',
  standalone: true,
  templateUrl: './plantilla.component.html',
  styleUrls: ['./plantilla.component.css'],
})
export class PlantillaComponent {
  private jugadoresService = inject(JugadoresService);
  jugadores = this.jugadoresService.jugadores;
}
