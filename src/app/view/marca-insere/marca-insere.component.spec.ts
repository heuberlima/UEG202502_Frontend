import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MarcaInsereComponent } from './marca-insere.component';

describe('MarcaInsereComponent', () => {
  let component: MarcaInsereComponent;
  let fixture: ComponentFixture<MarcaInsereComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [MarcaInsereComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MarcaInsereComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
