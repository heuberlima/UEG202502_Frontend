import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';


import { AutomovelListaComponent } from './view/automovel-lista/automovel-lista.component';
import { InicioComponent } from './view/inicio/inicio.component';
import { AutomovelAlteraComponent } from './view/automovel-altera/automovel-altera.component';
import { AutomovelConsultaComponent } from './view/automovel-consulta/automovel-consulta.component';
import { AutomovelInsereComponent } from './view/automovel-insere/automovel-insere.component';
import { MarcaListaComponent } from './view/marca-lista/marca-lista.component';
import { MarcaAlteraComponent } from './view/marca-altera/marca-altera.component';
import { MarcaConsultaComponent } from './view/marca-consulta/marca-consulta.component';
import { MarcaInsereComponent } from './view/marca-insere/marca-insere.component';
import { PedidoFormComponent } from './view/pedido-form/pedido-form.component';
import { PedidoListaComponent } from './view/pedido-lista/pedido-lista.component';


@NgModule({
  declarations: [
    AppComponent,
    InicioComponent,
    AutomovelListaComponent,
    AutomovelAlteraComponent,
    AutomovelConsultaComponent,
    AutomovelInsereComponent,
    MarcaListaComponent,
    MarcaAlteraComponent,
    MarcaConsultaComponent,
    MarcaInsereComponent,
    PedidoFormComponent,
    PedidoListaComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    FormsModule

  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
