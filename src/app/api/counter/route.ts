import { NextResponse } from "next/server";


export async function GET(request:Request) {

    // console.log({method: request.method});

    return NextResponse.json({
        method: 'GET', // es solo para ilustrar
        count: 100,
    });

}

export async function POST(request:Request) {

    // console.log({method: request.method});

    return NextResponse.json({
        method: 'POST', // es solo para ilustrar
        count: 100,
    });

}