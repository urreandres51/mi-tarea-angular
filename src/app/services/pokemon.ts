import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { forkJoin, map, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PokemonService {

  constructor(private http: HttpClient) {}

  getPokemons(): Observable<any[]> {

    const ids = Array.from({ length: 20 }, (_, i) => i + 1);
    const requests = ids.map((id) =>
      forkJoin({
        info: this.http.get<any>(`https://pokeapi.co/api/v2/pokemon/${id}`),
        species: this.http.get<any>(`https://pokeapi.co/api/v2/pokemon-species/${id}`)
      }).pipe(
        map((data) => {
          return {
            name: data.info.name,
            image: data.info.sprites.front_default,
            types: data.info.types.map((t: any) => t.type.name),
            description:
              data.species.flavor_text_entries.find(
                (entry: any) => entry.language.name === 'es'
              )?.flavor_text || 'Sin descripción'
          };
        })
      )
    );

    return forkJoin(requests);
  }

}