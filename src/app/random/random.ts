

import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RandomService } from '../random';

@Component({
  selector: 'app-random',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './random.html',
  styleUrl: './random.css',
})
export class Random {
  @Input() max: number = 10;

  currentNumber: number | null = null;
  message: string = '';
  messageColor: string = 'black';

  constructor(private randomService: RandomService) {}

  generate() {
    this.currentNumber = this.randomService.getRandomNumber(this.max);

    if (this.currentNumber !== null && this.currentNumber <= 0.5 * this.max) {
      this.message = `Liczba ${this.currentNumber} jest mniejsza lub równa połowie maksimum (${this.max}).`;
      this.messageColor = 'green';
    } else if (this.currentNumber !== null) {
      this.message = `Liczba ${this.currentNumber} jest większa niż połowa maksimum (${this.max}).`;
      this.messageColor = 'red';
    }
  }
}
