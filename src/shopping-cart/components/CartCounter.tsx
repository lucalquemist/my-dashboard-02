'use client';

import { useAppDispatch, useAppSelector } from "@/store";
import { addOne, initCounterState, substract } from "@/store/counter/CounterSlice"; // no va en archivo de barril para ver bien de donde viene
import { useEffect } from "react";
//import { useState } from "react";

interface Props {
    value?: number;
}

// esta interface podria estar en otro archivo en su carpeta correspondiente, video 88 minuto 2:00
export interface CounterResponse {
    method: string;
    count: number;
}

const getApiCounter = async():Promise<CounterResponse> => {
    const data = await fetch('/api/counter').then( res => res.json() );

    console.log({ data });
    return data;
}

export const CartCounter = ({ value = 0 }: Props) => { //en caso de no recubir un valor es 10

    // const [count, setCount] = useState(value)
    const count = useAppSelector( state => state.counter.count )
    const dispatch = useAppDispatch()

    // useEffect(() => {
        // //dispatch( resetCount(value) );
        // dispatch( initCounterState(value) );
    // }, [dispatch, value]);
    
    // el efecto no puede ser asincrono
    useEffect(() => {
        getApiCounter()
            .then( ({ count }) => dispatch( initCounterState(count) ) );
    }, [dispatch])

    return (
        <>
            <span className="text-9xl"> { count } </span>
            
            <div className="flex">
                <button
                    //onClick={() => setCount(count + 1)}
                    onClick={() => dispatch( addOne() ) }
                    className="flex items-center justify-center p-2 rounded-xl bg-gray-900 text-white hover:bg-gray-600 transition-all w-[100px] mr-2">
                    +1
                </button>

                <button
                    //onClick={() => setCount(count - 1)}
                    onClick={() => dispatch( substract() ) }
                    className="flex items-center justify-center p-2 rounded-xl bg-gray-900 text-white hover:bg-gray-600 transition-all w-[100px] mr-2">
                    -1
                </button>
            </div>
        </>
    )
}
