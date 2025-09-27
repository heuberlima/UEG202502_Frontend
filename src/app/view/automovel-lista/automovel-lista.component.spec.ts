import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AutomovelListaComponent } from './automovel-lista.component';

describe('AutomovelListaComponent', () => {
  let component: AutomovelListaComponent;
  let fixture: ComponentFixture<AutomovelListaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AutomovelListaComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AutomovelListaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
