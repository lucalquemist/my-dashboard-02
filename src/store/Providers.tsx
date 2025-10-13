'use client';

import { Provider } from "react-redux";
import { store } from "./";
import { useEffect } from "react";
import { setFavoritesPokemons } from "./pokemons/pokemons";


interface Props {
    children: React.ReactNode;
}

export const Providers = ({ children }: Props) => {

  useEffect(() => {
    const favorites = JSON.parse( localStorage.getItem('favorite-pokemons') ?? '{}' );
    // console.log(favorites);
    store.dispatch( setFavoritesPokemons(favorites) ); // el store no es una dependencia, se encuentra fuera del componente

  }, [])
  

  return (
    <Provider store={ store }>
        { children }
    </Provider>
  )
}
