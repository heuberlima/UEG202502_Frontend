import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Automovel } from '../model/automovel';

@Injectable({
  providedIn: 'root'
})
export class AutomovelService {

  private url = "http://localhost:8080/cautomovel/automovel";

  constructor(private httpClient : HttpClient) { }

  //Métodos que consomem os serviços HTTP do backend

  listarAutomoveis(): Observable<Automovel[]>{
    return this.httpClient.get<Automovel[]>(`${this.url}`);
  }

  inserirAutomovel(automovel: Automovel): Observable<object>{
    return this.httpClient.post(`${this.url}`, automovel);
  }

  alterarAutomovel(codigo: number, automovel: Automovel): Observable<object>{
    return this.httpClient.put(`${this.url}/${codigo}`, automovel);
  }

  excluirAutomovel(codigo: number): Observable<Object>{
    return this.httpClient.delete(`${this.url}/${codigo}`);
  }

  consultarAutomovel(codigo: number): Observable<Automovel>{
    return this.httpClient.get<Automovel>(`${this.url}/${codigo}`);
  }

}
