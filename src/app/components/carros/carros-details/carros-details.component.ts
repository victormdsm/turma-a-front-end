import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MdbFormsModule } from 'mdb-angular-ui-kit/forms';
import { Carro } from '../../../models/carro';
import Swal from 'sweetalert2'
import { CarrosService } from '../../../services/carros.service';

@Component({
  selector: 'app-carros-details',
  imports: [MdbFormsModule, FormsModule],
  templateUrl: './carros-details.component.html',
  styleUrl: './carros-details.component.scss'
})
export class CarrosDetailsComponent {

  @Input() carro!: Carro;

  @Output() retorno = new EventEmitter<any>;

  carroService = inject(CarrosService);

  salvar(){
    if(this.carro.id > 0){
      this.carroService.update(this.carro.id, this.carro).subscribe({
        next: (mensagem) => {
          Swal.fire({
            title: 'Editado com sucesso!',
            icon: 'success',
            confirmButtonText: 'Ok'
          });
          console.log(mensagem, 'salvo com sucesso');
        },
        error: (erro) => {
          Swal.fire({
            icon: "error",
            title: "Erro ao salvar",
            text: "Ocorreu um erro ao tentar salvar o veiculo",
          });
          console.log(erro);
        },
      });
      this.retorno.emit()
    } else {
     this.carroService.create(this.carro).subscribe({
        next: (mensagem) => {
          Swal.fire({
            title: 'Criado com sucesso!',
            icon: 'success',
            confirmButtonText: 'Ok'
          });
          console.log(mensagem, 'salvo com sucesso');
        },
        error: (erro) => {
          Swal.fire({
            icon: "error",
            title: "Erro ao salvar",
            text: "Ocorreu um erro ao tentar salvar o veiculo",
          });
          console.log(erro);
        }
      });
      this.retorno.emit();
    }
  }
}
