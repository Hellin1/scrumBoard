import { NextRequest, NextResponse } from "next/server";
import { BACKEND_URL } from "@lib/constants";
import { request } from "@lib/request";

export async function POST(req: NextRequest) {
    const body = await req.json();
    const data = await request.post(`${BACKEND_URL}/Comment/Create`, {
        body: JSON.stringify(body),
        throwOnError: true
    });

    return NextResponse.json(data);
}