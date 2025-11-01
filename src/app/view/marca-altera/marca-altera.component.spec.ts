import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MarcaAlteraComponent } from './marca-altera.component';

describe('MarcaAlteraComponent', () => {
  let component: MarcaAlteraComponent;
  let fixture: ComponentFixture<MarcaAlteraComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [MarcaAlteraComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MarcaAlteraComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
