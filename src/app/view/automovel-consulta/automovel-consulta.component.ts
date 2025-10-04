import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Automovel } from '../../model/automovel';
import { AutomovelService } from '../../service/automovel.service';

@Component({
  selector: 'app-automovel-consulta',
  standalone: false,
  templateUrl: './automovel-consulta.component.html',
  styleUrl: './automovel-consulta.component.css'
})
export class AutomovelConsultaComponent implements OnInit {

  automovel!: Automovel;
  codigo!: number;

  constructor(private automovelService: AutomovelService, private router: Router, private route: ActivatedRoute){}

  ngOnInit(): void {
      this.consultarAutomovel();
  }

  retornar(){
    this.router.navigate(['automovel-lista']);
  }

  consultarAutomovel(){
    this.codigo = this.route.snapshot.params['codigo'];
    this.automovel = new Automovel();
    this.automovelService.consultarAutomovel(this.codigo).subscribe(data => {
      this.automovel = data;
    });

  }

}
