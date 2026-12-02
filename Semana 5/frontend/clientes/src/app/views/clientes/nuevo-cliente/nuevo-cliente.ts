import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ICliente } from '../../../interfases/icliente';
import { Cliente } from '../../../services/cliente';

@Component({
  imports: [ReactiveFormsModule, RouterLink],
  selector: 'app-nuevo-cliente',
  styleUrl: './nuevo-cliente.css',
  templateUrl: './nuevo-cliente.html',
})
export class NuevoCliente implements OnInit {

  frmClientes:FormGroup;
  id: number = 0;

  constructor(private fb:FormBuilder, private readonly _clienteServicio:Cliente, 
    private readonly router:Router, private readonly parametros:ActivatedRoute, 
    private readonly _cdr: ChangeDetectorRef
  ){
    this.frmClientes = fb.group({
      nombre:['', Validators.required],
      apellido:['', Validators.required],
      correo: ['', [Validators.required, Validators.email]],
      telefono:['', Validators.required],
      estado:''
    })
  }

  ngOnInit(): void {
    this.id = Number(this.parametros.snapshot.paramMap.get('id'))
    this._clienteServicio.uno(this.id).subscribe({
      next: cliente =>{
        if(cliente){
          this.frmClientes.patchValue(cliente)
          this._cdr.detectChanges()
        }
      },
      error: error =>{
        console.log(error)
        alert('Ocurrio un error al cargar la informacion')
      }
    })
  }

  grabar(){
    if(this.frmClientes.invalid){
      this.frmClientes.markAllAsTouched()
      return
    }
    const cliente:ICliente = this.frmClientes.value
    if(this.id > 0 ){
      //actualizar
      cliente.id = this.id

      console.log(cliente)
       this._clienteServicio.editar(cliente).subscribe(
      {
        next : dato =>{
          if(dato.estado){
            alert('Se guardo con exito')
            this.frmClientes.reset();
            this.router.navigate(['/'])
          }
        },
        error: error =>{
          console.log(error)
          alert('Ocurrio un error al guardar')
        }
      }
    );
    }else{
      this._clienteServicio.insertar(cliente).subscribe(
            {
              next : dato =>{
                if(dato.estado){
                  alert('Se guardo con exito')
                  this.frmClientes.reset();
                  this.router.navigate(['/'])
                }
              },
              error: error =>{
                console.log(error)
                alert('Ocurrio un error al guardar')
              }
            }
          );
    }
   
    

  }


}
