import { Routes } from '@angular/router';
import { Clientes } from './views/clientes/clientes';
import { NuevoCliente } from './views/clientes/nuevo-cliente/nuevo-cliente';
import { Admin } from './admin/admin';
import { Pacientes } from './admin/pacientes/pacientes';
import { Citas } from './admin/citas/citas';
import { Reportes } from './admin/reportes/reportes';
import { authGuard } from './guards/auth-guard';

export const routes: Routes = [
    { path:'', component:Clientes, pathMatch:'full', canActivate:[authGuard]  },
    { path:'nuevo-cliente', component:NuevoCliente },
    { path:'editar-cliente/:id', component:NuevoCliente, canActivate:[authGuard] },
    {
        path:'seguridad',
        component:Admin,
        children:[
            {
                path:'pacientes',
                component:Pacientes
            },
            {
                path:'citas',
                component:Citas
            },{
                path:'reportes',
                component:Reportes
            },{
                path:'',
                redirectTo:'admin/pacientes',
                pathMatch:'full'
            }
        ]
    }

];


