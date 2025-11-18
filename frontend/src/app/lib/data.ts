import type { IssueData, IssuesByStatus } from "@lib/definitions";
import { BACKEND_URL } from "./constants";

export async function getUserIssues(userId: string): Promise<IssuesByStatus> {
    const url = `${BACKEND_URL}/Issue/ListUserIssues?userId=${userId}`;
    const issuesReq = await fetch(url);
    const issues = await issuesReq.json();

    return issues;
}

export async function getIssueCreateData(): Promise<IssueData> {
    const issueTypesPromise = fetch(`${BACKEND_URL}/Issue/ListIssueTypes`);
    const issueStatusesPromise = fetch(`${BACKEND_URL}/Issue/ListIssueStatuses`);
    const assigneesPromise = fetch(`${BACKEND_URL}/User/List`);

    const [issueTypesRes, issueStatusesRes, assigneesRes] = await Promise.all([issueTypesPromise, issueStatusesPromise, assigneesPromise]);

    if (!issueTypesRes.ok || !issueStatusesRes.ok || !assigneesRes.ok)
        throw new Error("Failed to fetch data");

    const issueTypesDataPromise = issueTypesRes.json();
    const issueStatusesDataPromise = issueStatusesRes.json();
    const assigneesDataPromise = assigneesRes.json();
    const [issueTypes, issueStatuses, assignees] = await Promise.all([issueTypesDataPromise, issueStatusesDataPromise, assigneesDataPromise]);

    const data: IssueData = { issueTypes, issueStatuses, assignees };
    return data;
}

