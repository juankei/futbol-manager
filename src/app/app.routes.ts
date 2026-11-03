import { Routes } from '@angular/router';
import { InicioComponent } from './pages/inicio/inicio.component';
import { PlantillaComponent } from './pages/plantilla/plantilla.component';
import { ConvocatoriaComponent } from './pages/convocatoria/convocatoria.component';
import { PartidosComponent } from './pages/partidos/partidos.component';
import { AnadirJugadorComponent } from './pages/anadir-jugador/anadir-jugador.component';
import { NotFoundComponent } from './pages/not-found/not-found.component';

export const routes: Routes = [
  { path: '', component: InicioComponent },
  { path: 'plantilla', component: PlantillaComponent },
  { path: 'convocatoria', component: ConvocatoriaComponent },
  { path: 'partidos', component: PartidosComponent },
  { path: 'anadir-jugador', component: AnadirJugadorComponent },
  { path: '**', component: NotFoundComponent }, 
];