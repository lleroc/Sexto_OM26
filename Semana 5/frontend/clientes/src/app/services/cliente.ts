import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { ICliente } from '../interfases/icliente';

@Service()
export class Cliente {

    ruta:string = 'http://localhost/sexto/semana%205/backend/api.php';

    private readonly _http = inject(HttpClient)

    todos():Observable<ICliente[]>{
        return this._http.get<ICliente[]>(this.ruta)
    }
    uno(id:number):Observable<ICliente>{
        return this._http.get<ICliente>(this.ruta+'?id='+ id)
    }
    insertar(cliente:ICliente):Observable<any>{
        return this._http.post<ICliente>(this.ruta,cliente)
    }
    editar(cliente:ICliente):Observable<any>{
        return this._http.put<ICliente>(this.ruta + '?id=' + cliente.id ,cliente)
    }
    eliminar(id:number):Observable<any>{
        return this._http.delete<ICliente>(this.ruta+'?id='+ id)
    }

}
