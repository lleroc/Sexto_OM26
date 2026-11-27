import { Routes } from '@angular/router';
import { Clientes } from './views/clientes/clientes';
import { NuevoCliente } from './views/clientes/nuevo-cliente/nuevo-cliente';

export const routes: Routes = [
    { path:'', component:Clientes, pathMatch:'full'  },
    { path:'nuevo-cliente', component:NuevoCliente },
    { path:'editar-cliente/:id', component:NuevoCliente },
];


