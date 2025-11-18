import { NextResponse } from "next/server";
import { BACKEND_URL } from "@lib/constants";
import { request } from "@lib/request";

export const dynamic = 'force-static';

export async function GET(req: Request) {
    const data = await request.get(`${BACKEND_URL}/Issue/ListIssueStatuses`, { throwOnError: false });
    return NextResponse.json(data);
}