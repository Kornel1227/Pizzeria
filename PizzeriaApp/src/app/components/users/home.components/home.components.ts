import { Component } from '@angular/core';
import { FilterComponents } from '../../shared/filter.components/filter.components';
import { CartComponents } from '../cart.components/cart.components';
import { PizzalistComponents } from '../pizzalist.components/pizzalist.components';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [FilterComponents, PizzalistComponents, CartComponents],
  templateUrl: './home.components.html',
  styleUrl: './home.components.scss',
})
export class HomeComponents {}
