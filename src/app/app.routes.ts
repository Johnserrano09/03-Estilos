import { Routes } from '@angular/router';
import { EstilosPage } from './features/estilos-page/estilos-page';
import { DaisyuiPageComponent } from './features/daisyui-page/daisyui-page';
import { SimpsonsPage } from './features/simpsons-page/simpsons-page';
import { SimpsonDetailPage } from './features/simpson-detail-page/simpson-detail-page';

export const routes: Routes = [

  {
    path: '',
    component: DaisyuiPageComponent   // Página principal
  },

 {
    path: 'simpsons',
    component: SimpsonsPage,
  },
  {
    path: 'simpsons/:id',
    component: SimpsonDetailPage,
  },

  {
    path: 'estilos',
    component: EstilosPage           
  }

];
