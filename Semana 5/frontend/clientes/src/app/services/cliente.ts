import { HttpClient } from '@angular/common/http';
import { inject, Service, signal } from '@angular/core';
import { map, Observable, tap } from 'rxjs';
import { ICliente } from '../interfases/icliente';
import { JsonPipe } from '@angular/common';

@Service()
export class Cliente {

    ruta:string = 'http://localhost/sexto/semana%205/backend/api.php';

    private readonly _http = inject(HttpClient)

    contadorSesion = signal(0)
    contadorCookies = signal(0)


    todos2():Observable<ICliente[]>{
        return this._http.get<ICliente[]>(this.ruta,{
            withCredentials:true,
            observe:'response'
        }).pipe(
            tap(res =>{
                this.contadorSesion.set(Number(res.headers.get("X-Contador-Sesion") ?? 0))
                this.contadorCookies.set(Number(res.headers.get("X-Contador-Cookie") ?? 0))
            }), map(res => res.body ?? [])
        )
    }

    contador = signal(Number(localStorage.getItem('contador') ?? 0))

 todos():Observable<ICliente[]>{
        return this._http.get<ICliente[]>(this.ruta).pipe(
            tap(clientes => {
                const valor = Number(localStorage.getItem('contador') ?? 0) + 1
                localStorage.setItem('contador', String(valor))

                this.contador.set(valor)

                localStorage.setItem('clientes',JSON.stringify(clientes))

            })
        )
    }

    clientes_en_localstorage():ICliente[]{
        return JSON.parse(localStorage.getItem('clientes') ?? '[]')
    }


    uno(id:number):Observable<ICliente>{
        return this._http.get<ICliente>(this.ruta+'?id='+ id,{withCredentials:true})
    }
    insertar(cliente:ICliente):Observable<any>{
        return this._http.post<ICliente>(this.ruta,cliente,{withCredentials:true})
    }
    editar(cliente:ICliente):Observable<any>{
        return this._http.put<ICliente>(this.ruta + '?id=' + cliente.id ,cliente,{withCredentials:true})
    }
    eliminar(id:number):Observable<any>{
        return this._http.delete<ICliente>(this.ruta+'?id='+ id,{withCredentials:true})
    }

}
