import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { diasDelMes, NavbarComponent } from './navbar';

describe('NavbarComponent', () => {
  let component: NavbarComponent;
  let fixture: ComponentFixture<NavbarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NavbarComponent],
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    fixture = TestBed.createComponent(NavbarComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

describe('diasDelMes', () => {
  it('starts the grid on Monday for every weekday', () => {
    const meses = [0, 9, 4, 1, 2, 5, 8];
    expect(meses.map((mes) => diasDelMes(2024, mes).indexOf(1))).toEqual([0, 1, 2, 3, 4, 5, 6]);
  });

  it('accounts for leap years and December', () => {
    expect(diasDelMes(2024, 1).at(-1)).toBe(29);
    expect(diasDelMes(2100, 1).at(-1)).toBe(28);
    expect(diasDelMes(2024, 11).at(-1)).toBe(31);
  });
});
