import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Automovel } from '../../model/automovel';
import { AutomovelService } from '../../service/automovel.service';

import { Marca } from '../../model/marca';
import { MarcaService } from '../../service/marca.service';


@Component({
  selector: 'app-automovel-altera',
  standalone: false,
  templateUrl: './automovel-altera.component.html',
  styleUrl: './automovel-altera.component.css'
})
export class AutomovelAlteraComponent implements OnInit {

  codigo!: number;
  automovel!: Automovel;
  marcas!: Marca[];

  constructor(private automovelService: AutomovelService, private marcaService: MarcaService,
    private router: Router,
    private route: ActivatedRoute) { }

  ngOnInit(): void {
    
    this.codigo = this.route.snapshot.params['codigo'];
    this.automovel = new Automovel();
    this.automovel.marca = new Marca();
    this.automovelService.consultarAutomovel(this.codigo).subscribe( data => { 
      this.automovel = data;
    });

    this.listarMarcas();
  }

  onSubmit(){
    this.automovelService.alterarAutomovel(this.codigo, this.automovel).subscribe(data =>{
      console.log(data);
      this.retornar();
    });
  }

  private listarMarcas(){
    this.marcaService.listarMarcas().subscribe(data => {
      this.marcas = data;
    });
  }

  retornar(){
    this.router.navigate(['automovel-lista']);
  }

}
