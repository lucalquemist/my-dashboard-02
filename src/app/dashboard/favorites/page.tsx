// import { PokemonsResponse, SimplePokemon } from "@/pokemons";
// import { PokemonGrid } from '../../../pokemons/components/PokemonGrid';
import { PokemonGrid, PokemonsResponse, SimplePokemon } from "@/pokemons";
import { FavoritePokemons } from '../../../pokemons/components/FavoritePokemons';

// no es obligatorio pero se recomienda evitar generar paginas del lado del cliente
export const metadata = {
 title: 'Favoritos',
 description: 'Pókemons favoritos',
};


export default async function PokemonsPage() {

  return (
    <div className="flex flex-col">

      <span className="text-5xl my-2">Pokémons favoritos <small className="text-blue-500">Global State</small></span>
      
      {/*<PokemonGrid pokemons={ [] } />*/}
      <FavoritePokemons />

    </div>
  );
}