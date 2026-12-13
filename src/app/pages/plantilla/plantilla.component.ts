import { Component, computed, inject, signal } from '@angular/core';
import { JugadoresService } from '../../services/jugadores.service';
import { ConvocatoriaService } from '../../services/convocatoria.service';
import { JugadorCardComponent } from '../../components/jugador-card/jugador-card.component';
import { Jugador, Posicion } from '../../models/jugador';
@Component({
  selector: 'app-plantilla',
  standalone: true,
  imports: [JugadorCardComponent],
  templateUrl: './plantilla.component.html',
  styleUrls: ['./plantilla.component.css'],
})
export class PlantillaComponent {
  // Servicio de jugadores
  private jugadoresService = inject(JugadoresService);
  // Servicio de convocatoria
  convocatoria = inject(ConvocatoriaService);
  // Lista de jugadores
  jugadores = this.jugadoresService.jugadores;
  // Mensaje de estado
  mensaje = signal<{ texto: string; tipo: 'ok' | 'error' } | null>(null);

  // Texto de búsqueda
  busqueda = signal('');
  // Filtro por posición
  posicionFiltro = signal('');
  // Lista de posiciones
  posiciones: Posicion[] = ['Portero', 'Defensa', 'Centrocampista', 'Delantero'];

  // Lista de jugadores filtrados por búsqueda y posición
 jugadoresFiltrados = computed(() => {
  // Variables para el texto de búsqueda, la posición y el resultado
  let texto;
  let posicion;
  let resultado;
  
  // Obtiene el texto de búsqueda y la posición seleccionada
  texto = this.normalizar(this.busqueda());
  // Normaliza el texto de búsqueda
  posicion = this.posicionFiltro();
 
  resultado = this.jugadores().filter(j =>
    this.normalizar(j.nombre).includes(texto) &&
    (!posicion || j.posicion === posicion)
  );
  return resultado;

});

  // Limpia los filtros de búsqueda y posición
  limpiarBusqueda(): void {
  this.busqueda.set('');
  this.posicionFiltro.set('');
}
    // Filtra por posición seleccionada en el evento del select
  alFiltrarPosicion(evento: Event): void {
    this.posicionFiltro.set((evento.target as HTMLSelectElement).value);
  }

    
    // Filtra por texto de búsqueda en el evento del input
  alBuscar(evento: Event): void {
    this.busqueda.set((evento.target as HTMLInputElement).value);
  }



  // Quita tildes y mayúsculas 
  private normalizar(texto: string): string {
    return texto
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .trim();
  }

  // Convoca a un jugador
  onConvocar(jugador: Jugador) {
    let error;
    // Intenta convocar al jugador y captura cualquier error
    error = this.convocatoria.convocar(jugador);
    // Si hay un error, muestra el mensaje de error, de lo contrario muestra el mensaje de éxito
    if (error) {
      this.mensaje.set({ texto: error, tipo: 'error' });
    } else {
      this.mensaje.set({ texto: `${jugador.nombre} convocado`, tipo: 'ok' });
    }
  }

  // Elimina a un jugador de la convocatoria y de la lista de jugadores
  onEliminar(jugador: Jugador) {
    this.convocatoria.retirar(jugador.codigo);      
    this.jugadoresService.eliminarJugador(jugador.codigo);
    this.mensaje.set({ texto: `${jugador.nombre} eliminado`, tipo: 'ok' });
  }
}