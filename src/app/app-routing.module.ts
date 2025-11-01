import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { InicioComponent } from './view/inicio/inicio.component';
import { AutomovelListaComponent } from './view/automovel-lista/automovel-lista.component';
import { AutomovelInsereComponent } from './view/automovel-insere/automovel-insere.component';
import { AutomovelAlteraComponent } from './view/automovel-altera/automovel-altera.component';
import { AutomovelConsultaComponent } from './view/automovel-consulta/automovel-consulta.component';

import { MarcaListaComponent } from './view/marca-lista/marca-lista.component';
import { MarcaInsereComponent } from './view/marca-insere/marca-insere.component';
import { MarcaAlteraComponent } from './view/marca-altera/marca-altera.component';
import { MarcaConsultaComponent } from './view/marca-consulta/marca-consulta.component';
import { PedidoFormComponent } from './view/pedido-form/pedido-form.component';
import { PedidoListaComponent } from './view/pedido-lista/pedido-lista.component';

const routes: Routes = [

  {path: '', redirectTo: 'inicio', pathMatch: 'full'},
  {path: 'automovel-lista', component: AutomovelListaComponent},
  {path: 'automovel-altera/:codigo', component: AutomovelAlteraComponent},
  {path: 'automovel-insere', component: AutomovelInsereComponent},
  {path: 'automovel-consulta/:codigo', component: AutomovelConsultaComponent},
  {path: 'marca-lista', component: MarcaListaComponent},
  {path: 'marca-altera/:codigo', component: MarcaAlteraComponent},
  {path: 'marca-insere', component: MarcaInsereComponent},
  {path: 'marca-consulta/:codigo', component: MarcaConsultaComponent},
  {path: 'pedido-form', component: PedidoFormComponent},
  { path: 'pedido-form/:id', component: PedidoFormComponent } ,       // editar pedido
  {path: 'pedido-lista', component: PedidoListaComponent},
  {path: 'inicio', component: InicioComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
