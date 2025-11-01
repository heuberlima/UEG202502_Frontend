import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Marca } from '../model/marca';

@Injectable({
  providedIn: 'root'
})
export class MarcaService {

  private url = "http://localhost:8080/cmarca/marca";

  
  constructor(private httpClient: HttpClient) { }

  //Listar as marcas a partir da chamada do método da API Rest que está contida na URL especificada
  listarMarcas(): Observable<Marca[]>{
    return this.httpClient.get<Marca[]>(`${this.url}`);
  }

  //Consultar a marca a partir do ID informado
  consultarMarca(codigo: number): Observable<Marca>{
    return this.httpClient.get<Marca>(`${this.url}/${codigo}`);
  }

  //Método para incluir uma nova marca, a partir da chamada HTTP REST, tipo POST
  incluirMarca(marca: Marca): Observable<Object>{
    return this.httpClient.post(`${this.url}`, marca);
  }

  //Método para alterar uma marca, a partir da chamada HTTP REST, tipo PUT
  alterarMarca(codigo: number, marca: Marca): Observable<Object>{
    return this.httpClient.put(`${this.url}/${codigo}`, marca);
  }

  //Método para alterar uma marca, a partir da chamada HTTP REST, tipo DELETE
  excluirMarca(codigo: number): Observable<Object>{
    return this.httpClient.delete(`${this.url}/${codigo}`);
  }
}
