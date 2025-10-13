import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface CounterState {
    count: number;
    isReady: boolean;
}

const initialState = {
    count: 5,
    isReady: false,
}

const CounterSlice = createSlice({
  name: 'counter',
  initialState,
  reducers: {

    initCounterState( state, action: PayloadAction<number> ) {
        if ( state.isReady ) return;

        state.count = action.payload;
        state.isReady = true;
    },

    addOne( state ) {
        state.count++;
    },

    substract( state ) {
        if( state.count === 0 ) return;
        state.count--;
    },

    resetCount( state, action: PayloadAction<number> ) {
        // nuestro reducer debe producir un nuevo estado basado en la acción
        if( action.payload < 0 ) action.payload = 0;
        
        state.count = action.payload;
    }

  }
});

export const { addOne, substract, resetCount, initCounterState } = CounterSlice.actions;

export default CounterSlice.reducer;