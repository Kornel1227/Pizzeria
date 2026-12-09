import { Component } from '@angular/core';
import { HeroComponents } from '../hero.components/hero.components';
import { NavbarComponents } from '../navbar.components/navbar.components';

@Component({
  selector: 'app-header',
  imports: [NavbarComponents, HeroComponents],
  templateUrl: './header.components.html',
  styleUrl: './header.components.scss',
})
export class HeaderComponents {}
