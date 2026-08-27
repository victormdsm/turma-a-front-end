import { Component, inject, TemplateRef, ViewChild } from '@angular/core';
import { RouterLink } from "@angular/router";
import { Carro } from '../../../models/carro';
import { MdbModalModule, MdbModalRef, MdbModalService } from 'mdb-angular-ui-kit/modal';
import { CarrosDetailsComponent } from '../carros-details/carros-details.component';
import { CarrosService } from '../../../services/carros.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-carros-list',
  imports: [RouterLink, CarrosDetailsComponent, MdbModalModule],
  templateUrl: './carros-list.component.html',
  styleUrl: './carros-list.component.scss'
})
export class CarrosListComponent {

  @ViewChild('modalCarroDetalhe') modalCarroDetalhe!: TemplateRef<any>;
  modalRef!: MdbModalRef<any>;
  lista: Carro[] = []
  carroEdit: Carro = new Carro();

  carroService = inject(CarrosService);

  constructor(private readonly modalService: MdbModalService) {
  }

  ngOnInit() {
    this.findAll();
  }


  findAll() {
    this.carroService.listAll().subscribe({
      next: (retorno) => {
        this.lista = retorno;
      },
      error: (erro) => {
        console.log(erro);
        Swal.fire({
          icon: "error",
          title: "Falha de carregamento",
          text: "Ocorreu um erro ao tentar carregar a lista",
        });
      } 
    });
  }



  deletar(carro: Carro) {
    Swal.fire({
      title: "Voce tem certeza que deseja deletar?",
      showCancelButton: true,
      cancelButtonText: "Cancelar",
      confirmButtonText: "Salvar",
    }).then((result) => {
      if (result.isConfirmed) {
        this.carroService.delete(carro.id).subscribe({
          next: (retorno) => {
            Swal.fire({
              title: "Deletado com sucesso!",
              text: "O carro foi deletado com sucesso!",
              icon: "success"
            });
            this.findAll();
          },
          error: (erro) => {
            console.log(erro);
            Swal.fire({
              icon: "error",
              title: "Erro ao deletar",
              text: "Ocorreu um erro ao tentar deletar o veiculo",
            });
          } 
        });
      } 
    });
  }

  new() {
    this.carroEdit = new Carro();
    this.modalRef = this.modalService.open(this.modalCarroDetalhe);
  }

  edit(carro: Carro) {
    this.carroEdit = Object.assign({}, carro);
    this.modalRef = this.modalService.open(this.modalCarroDetalhe);
  }

  retornoDetalhe() {
    this.findAll();
    this.modalRef.close();
  }
}
