import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { Random } from './random/random';
import { List } from './list/list';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, Random, List],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  description: string =
      'To jest strona przygotowana na laboratorium.';
}
