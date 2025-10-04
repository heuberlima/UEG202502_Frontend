import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { InicioComponent } from './view/inicio/inicio.component';
import { AutomovelListaComponent } from './view/automovel-lista/automovel-lista.component';
import { AutomovelInsereComponent } from './view/automovel-insere/automovel-insere.component';
import { AutomovelAlteraComponent } from './view/automovel-altera/automovel-altera.component';
import { AutomovelConsultaComponent } from './view/automovel-consulta/automovel-consulta.component';

const routes: Routes = [

  {path: '', redirectTo: 'inicio', pathMatch: 'full'},
  {path: 'automovel-lista', component: AutomovelListaComponent},
  {path: 'automovel-altera/:codigo', component: AutomovelAlteraComponent},
  {path: 'automovel-insere', component: AutomovelInsereComponent},
  {path: 'automovel-consulta/:codigo', component: AutomovelConsultaComponent},
  {path: 'inicio', component: InicioComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
