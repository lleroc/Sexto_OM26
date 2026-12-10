import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Facturas as serviciofac} from '../../services/facturas'
import { jsPDF} from 'jspdf'
@Component({
  imports: [CommonModule],
  selector: 'app-facturas',
  styleUrl: './facturas.css',
  templateUrl: './facturas.html',
})
export class Facturas implements OnInit{

  constructor(private readonly facservice: serviciofac,
    private readonly cdr: ChangeDetectorRef
  ){}

  facturas:any[] = []

  ngOnInit(): void {
    this.facservice.listarFacturas().subscribe(
      {
        next: lista =>{
          console.log(lista)
          this.facturas = lista
          this.cdr.detectChanges()
        },
        error: dato =>{
          console.log(dato)
          alert('No se logro cargar las facturas')
        }
      }
    )
  }


  imprimir(){
    window.print()
  }


  descargarPDF(id:any){
    

  }


}
