import { Component, OnInit } from '@angular/core';
import { Cliente } from '../../services/cliente';

@Component({
  imports: [],
  selector: 'app-clientes',
  styleUrl: './clientes.css',
  templateUrl: './clientes.html',
})
export class Clientes implements OnInit {

  listaClientes:any[] = []

  constructor(private _clienteServicio:Cliente){}
  
  ngOnInit(): void {
    this._clienteServicio.todos().subscribe(
      {
        next: datos =>{
          this.listaClientes = datos
          console.table(this.listaClientes)
        },
        error: error => console.log(error)
      }
    )  
  }


}
