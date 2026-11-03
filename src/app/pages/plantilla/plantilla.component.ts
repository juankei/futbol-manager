import { Component, inject } from '@angular/core';
import { JugadoresService } from '../../services/jugadores.service';
import { JugadorCardComponent } from '../../components/jugador-card/jugador-card.component';
import { Jugador } from '../../models/jugador';

@Component({
  selector: 'app-plantilla',
  standalone: true,
  imports: [JugadorCardComponent],
  templateUrl: './plantilla.component.html',
  styleUrls: ['./plantilla.component.css'],
})
export class PlantillaComponent {
  private jugadoresService = inject(JugadoresService);
  jugadores = this.jugadoresService.jugadores;

  onConvocar(jugador: Jugador) {
    console.log('Convocar:', jugador.nombre);
  }

  onEliminar(jugador: Jugador) {
    this.jugadoresService.eliminarJugador(jugador.codigo);
  }
}