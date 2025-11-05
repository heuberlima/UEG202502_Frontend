import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { PedidoService } from '../../service/pedido.service';
import { Pedido } from '../../model/pedido'; 

@Component({
  selector: 'app-pedido-lista',
  standalone: false,
  templateUrl: './pedido-lista.component.html',
  styleUrls: ['./pedido-lista.component.css']
})
export class PedidoListaComponent implements OnInit {

  pedidos: Pedido[] = [];

  constructor(
    private pedidoService: PedidoService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.carregarPedidos();
  }

  carregarPedidos(): void {
    this.pedidoService.listarPedidos().subscribe({
      next: dados => this.pedidos = dados,
      error: erro => console.error('Erro ao carregar pedidos', erro)
    });
  }

  editarPedido(pedido: Pedido): void {
    // Navega para o formulário passando o ID do pedido
    this.router.navigate(['/pedido-form', pedido.codigo]);
  }

   inserirPedido(){
    this.router.navigate(['pedido-form']);
  }

   excluirPedido(pedido: Pedido, event: MouseEvent): void {
    event.stopPropagation(); // impede que o clique edite também

    if (confirm(`Deseja realmente excluir o pedido de código ${pedido.codigo}?`)) {
      this.pedidoService.excluir(pedido.codigo).subscribe({
        next: () => {
          alert('Pedido excluído com sucesso!');
          this.carregarPedidos(); // atualiza a listagem
        },
        error: (err) => {
          console.error('Erro ao excluir pedido', err);
          alert('Erro ao excluir o pedido.');
        }
      });
    }
  }


}
