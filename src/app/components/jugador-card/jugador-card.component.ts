import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Jugador } from '../../models/jugador';

@Component({
  selector: 'app-jugador-card',
  standalone: true,
  templateUrl: './jugador-card.component.html',
  styleUrls: ['./jugador-card.component.css'],
})
export class JugadorCardComponent {
  // Jugador que se muestra en la tarjeta
  @Input({ required: true }) jugador!: Jugador;
  // Indica si el jugador está convocado
  @Input() convocado = false;
  // Evento que se emite cuando se convoca al jugador
  @Output() convocar = new EventEmitter<Jugador>();
  // Evento que se emite cuando se elimina al jugador
  @Output() eliminar = new EventEmitter<Jugador>();
  
  get claseEstado(): string {
    return 'estado-' + this.jugador.estado.toLowerCase();
  }



  alFallar(evento: Event): void {
    (evento.target as HTMLImageElement).src = this.porDefecto;
}

// Imagen por defecto cuando el jugador no tiene foto o su foto falla.
  readonly porDefecto =
    // Prefijo que indica "esto no es una URL, es una imagen SVG escrita directamente".
    'data:image/svg+xml;utf8,' +
    // encodeURIComponent convierte caracteres especiales 
    // para que el texto sea válido dentro de una URL.
    encodeURIComponent(
      // Lienzo del SVG: 100x100 unidades. Se escala al tamaño que le dé el CSS.
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">' +
      // Fondo gris azulado que ocupa todo el lienzo.
      '<rect width="100" height="100" fill="#cfd8e3"/>' +
      // Cabeza: círculo en el centro, a 38 de altura, radio 18.
      '<circle cx="50" cy="38" r="18" fill="#8fa3b8"/>' +
      // Hombros: elipse en la parte baja, que se corta por el borde y parece un torso.
      '<ellipse cx="50" cy="85" rx="30" ry="24" fill="#8fa3b8"/></svg>'
    );
}