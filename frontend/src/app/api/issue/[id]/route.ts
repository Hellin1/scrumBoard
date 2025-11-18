import { NextResponse } from "next/server";
import { BACKEND_URL } from "@lib/constants";
import { request } from "@lib/request";

export async function GET(
    req: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    const { id } = await params;
    const issueDetail = await request.get(`${BACKEND_URL}/Issue/GetIssueDetail?id=${id}`);

    return NextResponse.json(issueDetail);
}