import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AutomovelInsereComponent } from './automovel-insere.component';

describe('AutomovelInsereComponent', () => {
  let component: AutomovelInsereComponent;
  let fixture: ComponentFixture<AutomovelInsereComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AutomovelInsereComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AutomovelInsereComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
