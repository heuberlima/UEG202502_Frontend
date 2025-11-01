import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Marca } from '../../model/marca';
import { MarcaService } from '../../service/marca.service';

@Component({
  selector: 'app-marca-lista',
  standalone: false,
  templateUrl: './marca-lista.component.html',
  styleUrls: ['./marca-lista.component.css']
})
export class MarcaListaComponent implements OnInit {


  marcas!: Marca[];

  constructor(private marcaService: MarcaService, private router: Router) { }

  ngOnInit(): void {

    this.listarMarcas();

  }

  private listarMarcas(){
    this.marcaService.listarMarcas().subscribe(data => {
      this.marcas = data;
    });
  }

  alterarMarca(codigo: number){
    this.router.navigate(['marca-altera', codigo])
  }

  consultarMarca(codigo: number){
    this.router.navigate(['marca-consulta', codigo])
  }

  inserirMarca(){
    this.router.navigate(['marca-insere'])
  }

  excluirMarca(codigo: number){
    if(confirm("Confirma a exclusão da Marca?")){
      this.marcaService.excluirMarca(codigo).subscribe(data => {
        console.log(data);
        this.listarMarcas();
      })
    }
  }

}
