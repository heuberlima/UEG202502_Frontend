import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AutomovelConsultaComponent } from './automovel-consulta.component';

describe('AutomovelConsultaComponent', () => {
  let component: AutomovelConsultaComponent;
  let fixture: ComponentFixture<AutomovelConsultaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AutomovelConsultaComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AutomovelConsultaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
