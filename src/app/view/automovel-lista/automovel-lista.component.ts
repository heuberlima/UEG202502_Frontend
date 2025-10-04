import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Automovel } from '../../model/automovel';
import { AutomovelService } from '../../service/automovel.service';

@Component({
  selector: 'app-automovel-lista',
  standalone: false,
  templateUrl: './automovel-lista.component.html',
  styleUrl: './automovel-lista.component.css'
})
export class AutomovelListaComponent implements OnInit {

  automoveis!: Automovel[];

  constructor(private autoService: AutomovelService, private router: Router){}

  ngOnInit(): void {
      this.listarAutomoveis();
  }

  private listarAutomoveis(){
    this.autoService.listarAutomoveis().subscribe( data => {
      this.automoveis = data;
    });
  }

  alterarAutomovel(codigo: number){
    this.router.navigate(['automovel-altera', codigo]);
  }

  inserirAutomovel(){
    this.router.navigate(['automovel-insere']);
  }

  consultarAutomovel(codigo: number){
    this.router.navigate(['automovel-consulta', codigo]);
  }

  excluirAutomovel(codigo: number){
    if(confirm("Deseja realmente excluir o automóvel?")){
      this.autoService.excluirAutomovel(codigo).subscribe(data =>{
        console.log(data);
        this.listarAutomoveis();
      });
    }
  }


}
