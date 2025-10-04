import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Automovel } from '../../model/automovel';
import { AutomovelService } from '../../service/automovel.service';

@Component({
  selector: 'app-automovel-insere',
  standalone: false,
  templateUrl: './automovel-insere.component.html',
  styleUrl: './automovel-insere.component.css'
})
export class AutomovelInsereComponent {

  automovel: Automovel = new Automovel();

  constructor(private automovelService: AutomovelService, private router: Router){}

  onSubmit(){
    this.inserirAutomovel();
  }

  inserirAutomovel(){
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
