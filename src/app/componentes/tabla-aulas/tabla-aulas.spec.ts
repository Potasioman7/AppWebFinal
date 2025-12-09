import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TablaAulas } from './tabla-aulas';

describe('TablaAulas', () => {
  let component: TablaAulas;
  let fixture: ComponentFixture<TablaAulas>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TablaAulas]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TablaAulas);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
