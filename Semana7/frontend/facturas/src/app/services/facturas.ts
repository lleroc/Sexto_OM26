
import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';

@Service()
export class Facturas {
    ruta = 'http://localhost/sexto/semana7/backend/api.php'

    private readonly http = inject(HttpClient)

    listarEmpresas():Observable<any[]>{
        return this.http.get<any[]>(this.ruta+'?accion=listarEmpresas')
    }
    listarFacturas():Observable<any[]>{
        return this.http.get<any[]>(this.ruta+'?accion=listarFacturas')
    }

    obtenerFactura(id: number): Observable<any> {
    return this.http.get<any>(
      this.ruta + '?accion=obtenerFactura&id=' + id
    );
  }

}
