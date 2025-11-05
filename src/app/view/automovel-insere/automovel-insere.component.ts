import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Automovel } from '../../model/automovel';
import { AutomovelService } from '../../service/automovel.service';

import { Marca } from '../../model/marca';
import { MarcaService } from '../../service/marca.service';

@Component({
  selector: 'app-automovel-insere',
  standalone: false,
  templateUrl: './automovel-insere.component.html',
  styleUrl: './automovel-insere.component.css'
})
export class AutomovelInsereComponent {

  automovel: Automovel = new Automovel();
  marcas!: Marca[];

  constructor( private automovelService: AutomovelService, private marcaService: MarcaService, private router: Router) { }

  ngOnInit(): void {

    this.listarMarcas();

  }

  private listarMarcas(){
    this.marcaService.listarMarcas().subscribe(data => {
      this.marcas = data;
    });
  }

  onSubmit(){
    this.inserirAutomovel();
  }

  inserirAutomovel(){

    if (!this.automovel.marca) {
        alert('Selecione uma marca');
        return;
      }

    //this.automovel.codigo = 0;
    this.automovelService.inserirAutomovel(this.automovel).subscribe(data =>{
      console.log(data);
      this.retornar();
    });

  }

  retornar(){
    this.router.navigate(['automovel-lista']);
  }
 
}
