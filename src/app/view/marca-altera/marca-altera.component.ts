import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Marca } from '../../model/marca';
import { MarcaService } from '../../service/marca.service';

@Component({
  selector: 'app-marca-altera',
  standalone: false,
  templateUrl: './marca-altera.component.html',
  styleUrls: ['./marca-altera.component.css']
})
export class MarcaAlteraComponent implements OnInit {


  codigo!: number;
  marca!: Marca; 

  constructor(private marcaService: MarcaService,
    private router: Router,
    private route: ActivatedRoute) { }

  ngOnInit(): void {
    this.codigo = this.route.snapshot.params['codigo'];
    this.marca = new Marca();
    this.marcaService.consultarMarca(this.codigo).subscribe( data => {
      this.marca = data;
    });
  }

  onSubmit(){
    this.marcaService.alterarMarca(this.codigo, this.marca).subscribe( data => {
      console.log(data);
      this.listarMarca();
    })
  }

  listarMarca(){
    this.router.navigate(['marca-lista']);
  }

}
