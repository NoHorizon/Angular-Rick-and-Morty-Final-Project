import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';

import { AppComponent } from './app.component';
import { AppModule } from './app.module';

const API = 'https://rickandmortyapi.com/api/character';
const character = (name: string, gender: string) => ({
  name,
  gender,
  image: '',
  species: 'Human',
  status: 'Alive',
  location: { name: 'Earth' },
});
const results = [character('Rick Sanchez', 'Male'), character('Beth Smith', 'Female')];

describe('App', () => {
  let http: HttpTestingController;

  async function open(url: string) {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.autoDetectChanges();
    await TestBed.inject(Router).navigateByUrl(url);
    fixture.detectChanges();
    return { fixture, el: fixture.nativeElement as HTMLElement };
  }

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [AppModule],
      providers: [provideHttpClientTesting()],
    });
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('renders and filters characters on the home page', async () => {
    const { fixture, el } = await open('/home');
    http.match(API).forEach((req) => req.flush({ results: [...results] }));
    await fixture.whenStable();
    fixture.detectChanges();
    expect(el.querySelector('app-navbar')).toBeTruthy();
    expect(el.querySelectorAll('.card').length).toBe(2);
    expect(el.querySelectorAll('.carousel-item').length).toBe(2);

    const input = el.querySelector('#name') as HTMLInputElement;
    input.value = 'beth';
    input.dispatchEvent(new Event('input'));
    await fixture.whenStable();
    fixture.detectChanges();
    expect(el.querySelectorAll('.card').length).toBe(1);
    expect(el.querySelector('.card-title')?.textContent).toContain('Beth Smith');
  });

  it('loads alternates by name', async () => {
    const { fixture, el } = await open('/alters?name=Rick');
    http.expectOne(`${API}/?name=Rick`).flush({ results: [results[0]] });
    await fixture.whenStable();
    fixture.detectChanges();
    expect(el.querySelectorAll('.card').length).toBe(1);
  });

  it('renders the about page', async () => {
    const { el } = await open('/aboutus');
    expect(el.textContent).toContain('David Chartolani');
  });
});
