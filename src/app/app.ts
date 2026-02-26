import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  tarea: string = '';
  lista: string[] = [];

  add() {
    if (this.tarea.trim() === '') return;

    this.lista.push(this.tarea);
    this.tarea = '';
  }
}