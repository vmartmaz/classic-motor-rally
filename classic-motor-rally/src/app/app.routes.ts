import { Routes } from '@angular/router';
import { InicioComponent } from './pages/inicio/inicio.component';
import { CatalogoComponent } from './pages/catalogo/catalogo.component';
import { ItinerarioComponent } from './pages/itinerario/itinerario.component';
import { InscripcionComponent } from './pages/inscripcion/inscripcion.component';
import { GuiaEstiloComponent } from './pages/guia-estilo/guia-estilo.component';

export const routes: Routes = [
  {
    path: '',
    component: InicioComponent,
    title: 'Inicio | I Rally & Concentración Histórica Classic Motor',
  },
  {
    path: 'catalogo',
    component: CatalogoComponent,
    title: 'Catálogo | I Rally & Concentración Histórica Classic Motor',
  },
  {
    path: 'itinerario',
    component: ItinerarioComponent,
    title: 'Itinerario | I Rally & Concentración Histórica Classic Motor',
  },
  {
    path: 'inscripcion',
    component: InscripcionComponent,
    title: 'Inscripción | I Rally & Concentración Histórica Classic Motor',
  },
  {
    path: 'guia-estilo',
    component: GuiaEstiloComponent,
    title: 'Guía de Estilo | I Rally & Concentración Histórica Classic Motor',
  },
  {
    path: '**',
    redirectTo: '',
  },
];
