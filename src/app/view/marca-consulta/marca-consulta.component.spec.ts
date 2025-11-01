import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MarcaConsultaComponent } from './marca-consulta.component';

describe('MarcaConsultaComponent', () => {
  let component: MarcaConsultaComponent;
  let fixture: ComponentFixture<MarcaConsultaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [MarcaConsultaComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MarcaConsultaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
