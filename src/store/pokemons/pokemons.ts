import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { SimplePokemon } from '@/pokemons';


/* [{}, {}] almacenarlos en este formato es mas dificil de modificar */

interface PokemonState { // es la lista de pokemons favoritos
  favorites: { [key: string]: SimplePokemon },
}

// funcion para obtener los pokemons favoritos del localstorage
const getInitialState = () => {
  const favorites = JSON.parse( localStorage.getItem('favorite-pokemons') ?? '{}' );

  return favorites;
}

const initialState: PokemonState = {
  favorites: {},
  // ...getInitialState(),
  //'1': { id: '1', name: 'bulbasaur' },
}

const pokemonsSlice = createSlice({
  name: 'pokemons',
  initialState,
  reducers: { // las funciones en los reducers deben ser funciones puras, no deben ser asincronas ni tener contacto con el exterior si no que el resultado debe hacerse
    // en funcion de la accion, para una misma accion con el mismo estado el resultado siempre debe ser el mismo
    // no es una buena practica disparar efectos secundarios dentro de un reducer
    // en el minuto 3 lo edita del video 98

    setFavoritesPokemons( state, action: PayloadAction<{ [key: string]: SimplePokemon }> ) {
      state.favorites = action.payload;
    },

    toggleFavorite( state, action: PayloadAction<SimplePokemon> ) {

      const pokemon = action.payload;
      const { id } = pokemon;

      if( !!state.favorites[id] ) {
        delete state.favorites[id];
        return;
      }

      state.favorites[id] = pokemon;

    }

  }
});

export const { toggleFavorite, setFavoritesPokemons } = pokemonsSlice.actions

export default pokemonsSlice.reducer 