import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponents } from './components/shared/header.components/header.components';
import { NavbarComponents } from './components/shared/navbar.components/navbar.components';
import { HeroComponents } from './components/shared/hero.components/hero.components';
import { FooterComponents } from './components/shared/footer.components/footer.components';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, HeaderComponents, NavbarComponents, HeroComponents, FooterComponents],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('PizzeriaApp');
}
