import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './list.html',
  styleUrl: './list.css',
})
export class List {
  items: string[] = [];

    addItem(value: string) {
      const trimmed = value.trim();
      if (trimmed) {
        this.items.push(trimmed);
      }
    }

    removeItem(index: number) {
      this.items.splice(index, 1);
    }
}
