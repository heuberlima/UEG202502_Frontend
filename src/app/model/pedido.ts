import { ItensPedido } from './itens-pedido';

export class Pedido {
  codigo!: number;
  dataPedido!: string;
  totalPedido!: number;
  itens: ItensPedido[] = [];
}
