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
  private jugadoresService = inject(JugadoresService);

  posiciones: Posicion[] = ['Portero', 'Defensa', 'Centrocampista', 'Delantero'];
  estados: Estado[] = ['Disponible', 'Lesionado', 'Sancionado'];

  formulario = new FormGroup({
    codigo: new FormControl('', {
      nonNullable: true,
      validators: [
        Validators.required,
        Validators.pattern(/^JUG-[0-9]{4}$/),
        this.codigoDuplicado(),
      ],
    }),

    nombre: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(3)],
    }),

    dorsal: new FormControl(0, {
      nonNullable: true,
      validators: [Validators.required, Validators.min(1), Validators.max(99)],
    }),

    edad: new FormControl(0, {
      nonNullable: true,
      validators: [Validators.required, Validators.min(16), Validators.max(45)],
    }),

    posicion: new FormControl<Posicion | ''>('', {
      nonNullable: true,
      validators: [Validators.required],
    }),

    estado: new FormControl<Estado>('Disponible', {
      nonNullable: true,
      validators: [Validators.required],
    }),
  });


  private codigoDuplicado(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const valor = control.value as string;
      return valor && this.jugadoresService.existeCodigo(valor) ? { duplicado: true } : null;
    };
  }

  guardar(): void {
    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      return;
    }

    const jugadorNuevo = this.formulario.getRawValue() as Jugador;
    jugadorNuevo.nombre = jugadorNuevo.nombre.trim();

    this.jugadoresService.anadirJugador(jugadorNuevo);

    this.formulario.reset({
      codigo: '',
      nombre: '',
      dorsal: 0,
      edad: 0,
      posicion: '',
      estado: 'Disponible',
    });

    this.router.navigate(['/plantilla']);
  }
}