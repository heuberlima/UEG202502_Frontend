import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Pedido } from '../model/pedido';

@Injectable({
  providedIn: 'root'
})
export class PedidoService {
  private apiUrl = 'http://localhost:8080/cpedido'; // URL do seu backend Spring

  constructor(private http: HttpClient) {}

  incluirPedido(pedido: any): Observable<any> {
    return this.http.post(this.apiUrl, pedido);
  }

  listarPedidos(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  buscarPedidoPorId(id: number) {
    return this.http.get<Pedido>(`${this.apiUrl}/${id}`);
  }

  alterarPedido(id: number, pedido: Pedido) {
    return this.http.put(`${this.apiUrl}/${id}`, pedido);
  }

  excluir(id: number) {
  return this.http.delete(`${this.apiUrl}/${id}`);
  }

}
