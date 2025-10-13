import { configureStore, Middleware } from '@reduxjs/toolkit';
import CounterReducer from './counter/CounterSlice';
import PokemonsReducer from './pokemons/pokemons';
import { useDispatch, useSelector, TypedUseSelectorHook } from 'react-redux';
import { localStorageMiddleware } from './middlewares/localstorage-middleware';

export const store = configureStore({
  reducer: {
    counter: CounterReducer,
    pokemons: PokemonsReducer,
  },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(localStorageMiddleware as Middleware),

  // la version del profe está desactualizada
  //middleware: ( getDefaultMiddleware ) => getDefaultMiddleware()
  //.concat( localStorageMiddleware )

    
})

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof store.dispatch

// export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
// export const useAppSelector = useSelector.withTypes<RootState>();

// versiones de gpt
export const useAppDispatch: () => AppDispatch = useDispatch;
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
