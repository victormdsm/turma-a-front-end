import { Component, TemplateRef, ViewChild } from '@angular/core';
import { Carro } from '../../../models/carro';
import { MdbModalModule, MdbModalRef, MdbModalService } from 'mdb-angular-ui-kit/modal';
import { CarrosDetailsComponent } from '../carros-details/carros-details.component';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-carros-list',
  imports: [MdbModalModule, CarrosDetailsComponent],
  templateUrl: './carros-list.component.html',
  styleUrl: './carros-list.component.scss'
})
export class CarrosListComponent {


  @ViewChild('modalCarroDetails') modalCarroDetails!: TemplateRef<any>;

  modalRef!: MdbModalRef<any>;

  lista: Carro[] = []

  carroEdit: Carro = new Carro();

  constructor(private modalService: MdbModalService) {
    
  let carro1 = new Carro();
  
  carro1.id = 1;
  carro1.marca = 'Ford';
  carro1.modelo = 'Fiesta';

  let carro2 = new Carro();
  
  carro2.id = 2;
  carro2.marca = 'Fiat';
  carro2.modelo = 'Uno'

  let carro3 = new Carro();
  
  carro3.id = 3;
  carro3.marca = 'Honda';
  carro3.modelo = 'Civic'

    this.lista.push(carro1);
    this.lista.push(carro2);
    this.lista.push(carro3);
  }

  novoCarro() {
    this.carroEdit = new Carro();
    this.modalRef = this.modalService.open(this.modalCarroDetails);
  }

  editarCarro(carro:Carro){
    this.carroEdit = Object.assign({}, carro);
    this.modalRef = this.modalService.open(this.modalCarroDetails);
  } 

  deletar(carro: Carro) {
    
  }

  retornoDetalhe(carro: Carro) {
    
    this.modalRef.close();
     
    if(carro.id > 0){
      Swal.fire({
        title: 'Editado com sucesso!',
        icon: 'success',
        confirmButtonText: 'Ok'
      });
      let indice = this.lista.findIndex(c => c.id == carro.id);
      this.lista[indice] = carro;
    } else {
      Swal.fire({
        title: 'Salvo com sucesso!',
        icon: 'success',
        confirmButtonText: 'Ok'
      });
      carro.id = 70;
      this.lista.push(carro);
    }
  }
}
