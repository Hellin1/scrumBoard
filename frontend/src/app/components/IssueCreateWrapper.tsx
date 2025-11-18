"use server";
import { getIssueCreateData } from "@lib/data";
import IssueCreate from "./IssueCreate";

export default async function IssueCreateWrapper() {
    try {
        const issueData = await getIssueCreateData();
        return (
            <IssueCreate issueData={issueData} />
        )
    }
    catch {
        return <div className="bg-gray-100  rounded-lg w-md sm:w-lg md:w-md lg:w-2xl xl:w-2xl min-h-[200px] overflow-hidden flex flex-col items-center justify-center text-3xl p-4 gap-y-2 px-6 text-red-600">Network Error :(</div>;
    }
}