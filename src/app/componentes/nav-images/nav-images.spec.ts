import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NavImages } from './nav-images';

describe('NavImages', () => {
  let component: NavImages;
  let fixture: ComponentFixture<NavImages>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NavImages]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NavImages);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
