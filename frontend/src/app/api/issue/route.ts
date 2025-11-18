import { NextRequest, NextResponse } from "next/server";
import { BACKEND_URL } from "@lib/constants";
import { request } from "@lib/request";

export async function GET(req: Request) {
    const { searchParams } = new URL(req.url);
    const userId = searchParams.get("userId");

    const url = `${BACKEND_URL}/Issue/ListUserIssues?userId=${userId}`;
    const data = await request.get(url, { throwOnError: false });

    return NextResponse.json(data);
}


export async function POST(req: NextRequest) {
    const body = await req.json();
    
    const data = await request.post(`${BACKEND_URL}/Issue/Create`, {
        body: JSON.stringify(body),
        throwOnError: true
    });

    return NextResponse.json(data);
}

export async function PATCH(req: NextRequest) {
    const body = await req.json();

    const data = await request.patch(`${BACKEND_URL}/Issue/ChangeStatus`, {
        body: JSON.stringify(body),
        throwOnError: true
    });

    return NextResponse.json(data);
}


export async function DELETE(req: NextRequest) {
    const body = await req.json();

    const data = await request.delete(`${BACKEND_URL}/Issue/Delete`, {
        body: JSON.stringify(body),
        throwOnError: true
    });

    return NextResponse.json(data);
}