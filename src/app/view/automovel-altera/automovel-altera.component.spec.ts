import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AutomovelAlteraComponent } from './automovel-altera.component';

describe('AutomovelAlteraComponent', () => {
  let component: AutomovelAlteraComponent;
  let fixture: ComponentFixture<AutomovelAlteraComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AutomovelAlteraComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AutomovelAlteraComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
