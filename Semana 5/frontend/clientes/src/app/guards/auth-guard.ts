import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const authGuard: CanActivateFn = (route, state) => {
  
  const rutas = inject(Router)

  const usuario = localStorage.getItem('usuario')

  if(usuario == '1'){
    return true;
  }
  
  return rutas.createUrlTree(['/nuevo-cliente'], {
    queryParams:{returnUrl:state.url}
  })

};
