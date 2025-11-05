import { Component, OnInit } from '@angular/core';
import { PedidoService } from '../../service/pedido.service';
import { AutomovelService } from '../../service/automovel.service';
import { Pedido } from '../../model/pedido';
import { ItensPedido } from '../../model/itens-pedido';
import { Automovel } from '../../model/automovel';

import { ActivatedRoute } from '@angular/router';
import { Router } from '@angular/router';

@Component({
  selector: 'app-pedido-form',
  standalone: false,
  templateUrl: './pedido-form.component.html',
  styleUrls: ['./pedido-form.component.css']
})
export class PedidoFormComponent implements OnInit {

  automoveis: Automovel[] = [];
  pedido: Pedido = new Pedido();
  
  private pedidoId?: number;

  constructor(
    private pedidoService: PedidoService,
    private automovelService: AutomovelService,
    private route: ActivatedRoute,
     private router: Router 
  ) {}

  ngOnInit(): void {
    this.carregarAutomoveis();
    this.pedido.dataPedido = new Date().toISOString().split('T')[0];

    this.pedidoId = this.route.snapshot.params['id'];
    if (this.pedidoId) {
      this.carregarPedido(this.pedidoId);
    }
  }

carregarPedido(id: number): void {
  this.pedidoService.buscarPedidoPorId(id).subscribe({
    next: (p) => {
      // Garantir que o array seja uma cópia e que cada item tenha referência correta ao automóvel
      this.pedido = p;
      this.pedido.itens = p.itens.map(i => ({
        quantidade: i.quantidade,
        automovel: this.automoveis.find(a => a.codigo === i.automovel.codigo) || i.automovel
      }));
      this.calcularTotal();
    },
    error: (err) => console.error('Erro ao carregar pedido', err)
  });
}


  carregarAutomoveis(): void {
    this.automovelService.listarAutomoveis().subscribe({
      next: (dados) => this.automoveis = dados,
      error: (erro) => console.error('Erro ao carregar automóveis:', erro)
    });
  }

  adicionarItem(automovelId: number, quantidade: number): void {
    const automovel = this.automoveis.find(a => a.codigo === automovelId);
    if (automovel && quantidade > 0) {
      const item = {
        quantidade,
        automovel
      } as ItensPedido;

      this.pedido.itens.push(item);
      this.calcularTotal();
    }
  }


  removerItem(index: number): void {
    this.pedido.itens.splice(index, 1);
    this.calcularTotal();
  }

  calcularTotal(): void {
    this.pedido.totalPedido = this.pedido.itens.reduce(
      (soma, item) => soma + (item.automovel.precoVenda * item.quantidade),
      0
    );
  }

  salvarPedido(): void {
    if (this.pedido.itens.length === 0) {
      alert('Adicione pelo menos um item ao pedido.');
      return;
    }

    if (this.pedidoId) {
      // Atualizar pedido existente
      this.pedidoService.alterarPedido(this.pedidoId, this.pedido).subscribe({
        next: () => {
          alert('Pedido atualizado com sucesso!');
          this.router.navigate(['/pedido-lista']); // ✅ voltar para listagem
        },
        error: (err) => {
          console.error(err);
          alert('Erro ao atualizar pedido!');
        }
      });
    } else {
      // Novo pedido
      this.pedidoService.incluirPedido(this.pedido).subscribe({
        next: () => {
          alert('Pedido cadastrado com sucesso!');
          this.router.navigate(['pedido-lista']); // ✅ voltar para listagem
        },
        error: (err) => {
          console.error(err);
          alert('Erro ao salvar pedido!');
        }
      });
    }
  }

  retornar(){
    this.router.navigate(['pedido-lista']);
  }

}
