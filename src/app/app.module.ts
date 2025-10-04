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

@NgModule({
  declarations: [
    AppComponent,
    AutomovelListaComponent,
    InicioComponent,
    AutomovelAlteraComponent,
    AutomovelConsultaComponent,
    AutomovelInsereComponent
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
