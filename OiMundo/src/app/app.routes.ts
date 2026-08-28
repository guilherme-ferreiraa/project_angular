import { Routes } from '@angular/router';
import { Aula02 } from './aula02/aula02';
import { Home } from './home/home';
import {Exemplo4} from './exemplo4/exemplo4';
import {Exemplo5} from './exemplo5/exemplo5';
import {Exemplo6} from './exemplo6/exemplo6';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'aula02', component: Aula02 },
  { path : 'exemplo4', component: Exemplo4},
  { path : 'exemplo5' , component: Exemplo5},
  { path : 'exemplo6' , component: Exemplo6}
];