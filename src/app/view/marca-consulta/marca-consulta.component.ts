import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { MarcaService } from '../../service/marca.service';
import { Marca } from '../../model/marca';

@Component({
  selector: 'app-consultar-marca',
  standalone: false,
  templateUrl: './marca-consulta.component.html',
  styleUrls: ['./marca-consulta.component.css']
})
export class MarcaConsultaComponent implements OnInit {

  marca! : Marca;
  codigo! : number;


  constructor(private marcaService: MarcaService, private router: Router, private route: ActivatedRoute) { }

  ngOnInit(): void {
    this.codigo = this.route.snapshot.params['codigo'];
    this.marca = new Marca();
    this.marcaService.consultarMarca(this.codigo).subscribe( data => {
      this.marca = data;
    });
  }

  retornar(){
    this.router.navigate(['marca-lista']);
  }

}
