import { Component, inject } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, ReactiveFormsModule, ValidationErrors, ValidatorFn, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { JugadoresService } from '../../services/jugadores.service';
import { Estado, Jugador, Posicion } from '../../models/jugador';

@Component({
  selector: 'app-anadir-jugador',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './anadir-jugador.component.html',
  styleUrl: './anadir-jugador.component.css',
})
export class AnadirJugadorComponent {
  
  private router = inject(Router);
  // el servicio de jugadores que permite gestionar la plantilla del equipo
  private jugadoresService = inject(JugadoresService);

  // Posiciones y estados disponibles para los jugadores
  posiciones: Posicion[] = ['Portero', 'Defensa', 'Centrocampista', 'Delantero'];
  estados: Estado[] = ['Disponible', 'Lesionado', 'Sancionado'];

  // Formulario reactivo para añadir un nuevo jugador
  formulario = new FormGroup({
    codigo: new FormControl('', {
      nonNullable: true,
      validators: [
        Validators.required,
        // El código debe seguir el formato JUG-XXXX
        Validators.pattern(/^JUG-[0-9]{4}$/),
        this.codigoDuplicado(),
      ],
    }),
    // Nombre del jugador
    nombre: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(3)],
    }),

    // Dorsal del jugador
    dorsal: new FormControl(0, {
      nonNullable: true,
      // El dorsal debe estar entre 1 y 99 y no estar duplicado
      validators: [Validators.required, Validators.min(1), Validators.max(99), this.dorsalDuplicado()],
    }),

    // Edad del jugador
    edad: new FormControl(0, {
      nonNullable: true,
      validators: [Validators.required, Validators.min(16), Validators.max(45)],
    }),

    // Posición del jugador
    posicion: new FormControl<Posicion | ''>('', {
      nonNullable: true,
      validators: [Validators.required],
    }),

    // Estado del jugador
    estado: new FormControl<Estado>('Disponible', {
      nonNullable: true,
      validators: [Validators.required],
    }),

    // Foto del jugador
    foto: new FormControl('', { nonNullable: true }),
  });

  // funcion para guardar un nuevo jugador
  guardar(): void {
    let jugadorNuevo;
    // Si el formulario es inválido, se detiene la ejecución
    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      return;
    }
    // Se obtiene el valor del formulario como un objeto Jugador
    jugadorNuevo = this.formulario.getRawValue() as Jugador;
    // Se eliminan los espacios en blanco al inicio y al final del nombre y la foto del jugador
    jugadorNuevo.nombre = jugadorNuevo.nombre.trim();
    jugadorNuevo.foto = jugadorNuevo.foto?.trim() || undefined;
    // Se añade el nuevo jugador al servicio
    this.jugadoresService.anadirJugador(jugadorNuevo);
    // Se resetea el formulario para añadir otro jugador
    this.formulario.reset({
      codigo: '',
      nombre: '',
      dorsal: 0,
      edad: 0,
      posicion: '',
      estado: 'Disponible',
      foto: '',
    });

    // Se navega a la página de la plantilla de jugadores
    this.router.navigate(['/plantilla']);
  }

  // Validador para comprobar si el código del jugador ya existe
    private codigoDuplicado(): ValidatorFn {
      // Se obtiene el valor del control como cadena de texto
    return (control: AbstractControl): ValidationErrors | null => {
      const valor = control.value as string;
      return valor && this.jugadoresService.existeCodigo(valor) ? { duplicado: true } : null;
    };
  }

  // Validador para comprobar si el dorsal del jugador ya existe
    private dorsalDuplicado(): ValidatorFn {
      // Se obtiene el valor del control como número
    return (control: AbstractControl): ValidationErrors | null => {
      const valor = Number(control.value);
      return valor && this.jugadoresService.existeDorsal(valor) ? { duplicado: true } : null;
    };
  }
}