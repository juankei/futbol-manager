import { Component, inject, signal } from '@angular/core';
import { JugadoresService } from '../../services/jugadores.service';
import { ConvocatoriaService } from '../../services/convocatoria.service';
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
  convocatoria = inject(ConvocatoriaService);

  jugadores = this.jugadoresService.jugadores;
  mensaje = signal<{ texto: string; tipo: 'ok' | 'error' } | null>(null);

  onConvocar(jugador: Jugador) {
    const error = this.convocatoria.convocar(jugador);
    if (error) {
      this.mensaje.set({ texto: error, tipo: 'error' });
    } else {
      this.mensaje.set({ texto: `${jugador.nombre} convocado`, tipo: 'ok' });
    }
  }

  onEliminar(jugador: Jugador) {
    this.convocatoria.retirar(jugador.codigo);      
    this.jugadoresService.eliminarJugador(jugador.codigo);
    this.mensaje.set({ texto: `${jugador.nombre} eliminado`, tipo: 'ok' });
  }
}