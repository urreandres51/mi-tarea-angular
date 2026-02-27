import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PokemonService } from './services/pokemon';

console.log("ARCHIVO CARGADO");
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {

  pokemons: any[] = [];
  expandedIndex: number | null = null;

  constructor(private pokemonService: PokemonService) {}

  ngOnInit(): void {
    this.pokemonService.getPokemons().subscribe({
      next: (data) => {
        this.pokemons = data;
      }
    });
  }

  toggleCard(index: number) {
    this.expandedIndex = this.expandedIndex === index ? null : index;
  }
}