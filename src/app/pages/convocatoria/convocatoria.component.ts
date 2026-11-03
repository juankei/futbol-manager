import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ConvocatoriaService } from '../../services/convocatoria.service';

@Component({
  selector: 'app-convocatoria',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './convocatoria.component.html',
  styleUrls: ['./convocatoria.component.css'],
})
export class ConvocatoriaComponent {
  convocatoria = inject(ConvocatoriaService);
}