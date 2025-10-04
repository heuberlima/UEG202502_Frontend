import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Automovel } from '../../model/automovel';
import { AutomovelService } from '../../service/automovel.service';

@Component({
  selector: 'app-automovel-altera',
  standalone: false,
  templateUrl: './automovel-altera.component.html',
  styleUrl: './automovel-altera.component.css'
})
export class AutomovelAlteraComponent implements OnInit {

  codigo!: number;
  automovel!: Automovel;

  constructor(private automovelService: AutomovelService,
    private router: Router,
    private route: ActivatedRoute
  ){}

  ngOnInit(): void {
    this.consultarAutomovel();  
  }

  onSubmit(){
    this.automovelService.alterarAutomovel(this.codigo, this.automovel).subscribe(data =>{
      console.log(data);
      this.retornar();
    });
  }


  consultarAutomovel(){
    this.codigo = this.route.snapshot.params['codigo'];
    this.automovel = new Automovel();
    this.automovelService.consultarAutomovel(this.codigo).subscribe(data =>{
      this.automovel = data;
    });
  }

  retornar(){
    this.router.navigate(['automovel-lista']);
  }

}
