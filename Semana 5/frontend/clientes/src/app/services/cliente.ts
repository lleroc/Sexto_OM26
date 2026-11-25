import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';

@Service()
export class Cliente {

    ruta:string = 'http://localhost/sexto/semana%205/backend/api.php';

    private readonly _http = inject(HttpClient)

    todos():Observable<any[]>{
        return this._http.get<any[]>(this.ruta)
    }
    
}
