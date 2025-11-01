import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Marca } from '../../model/marca';
import { MarcaService } from '../../service/marca.service';

@Component({
  selector: 'app-marca-insere',
  standalone: false,
  templateUrl: './marca-insere.component.html',
  styleUrls: ['./marca-insere.component.css']
})
export class MarcaInsereComponent implements OnInit {

  marca: Marca = new Marca();

  constructor( private marcaService: MarcaService, private router: Router) { }

  ngOnInit(): void {
  }

  onSubmit(){
    this.incluirMarca();
  }

  incluirMarca(){
    //this.marca.codigo = 0;
    this.marcaService.incluirMarca(this.marca).subscribe(data => {
      console.log(data);
      this.listarMarca();
    })
  }

  listarMarca(){
    this.router.navigate(['marca-lista']);
  }
}
