"use client";
import type { Issue, IssuesByStatus, IssueStatus } from "@lib/definitions";
import { useEffect } from "react";
import { useShallow } from "zustand/shallow";
import { useIssueStore } from "@lib/store/issueStore";
import { useMockUserInfoStore } from "@lib/store/mockUserStore";
import { request } from "@lib/request";
import IssueDetail from "./IssueDetail";

export default function ScrumBoard() {
    const { userIssues, isUpdated, setIsUpdated, setUserIssues, setStatuses } = useIssueStore(
        useShallow((state) => ({
            isUpdated: state.isUpdated,
            setIsUpdated: state.setIsUpdated,
            userIssues: state.userIssues,
            setUserIssues: state.setUserIssues,
            setStatuses: state.setStatuses,
        }))
    );

    const userId = useMockUserInfoStore((state) => state.userId);

    useEffect(() => {
        fetchUserIssues();
        fetchDefaultStatuses();
    }, []);

    async function fetchUserIssues() {
        try {
            const data: IssuesByStatus = await request.get(`/api/issue?userId=${userId}`);
            setUserIssues(data);
        }
        catch (error) {
            console.error(error)
        }
    }

    async function fetchDefaultStatuses() {
        try {
            const data: IssueStatus[] = await request.get(`/api/issue/statuses`);
            setStatuses(data);
        }
        catch (error) {
            console.error(error)
        }
    }

    function handleOnClosing() {
        if (isUpdated) {
            fetchUserIssues();
            setIsUpdated(false);
        }
    }

    return (
        <div>
            <div className="border h-[600px] rounded-lg shadow-lg">
                <div className="w-full h-full flex p-4 gap-x-4" >
                    <IssueColumn issues={userIssues?.todo} title="To Do" onClosing={handleOnClosing} />
                    <IssueColumn issues={userIssues?.inProgress} title="In Progress" onClosing={handleOnClosing} />
                    <IssueColumn issues={userIssues?.testing} title="Testing" onClosing={handleOnClosing} />
                    <IssueColumn issues={userIssues?.done} title="Done" onClosing={handleOnClosing} />
                </div >
            </div>
        </div>
    );
}


function IssueColumn({ issues, title, onClosing }: Readonly<{ issues: Issue[], title: string, onClosing: () => void }>) {
    return <div className="text-center flex flex-col w-1/4 shadow-lg bg-gray-100 rounded-lg p-2 font-semibold">
        {title}
        <hr />
        <div className="p-1 flex flex-col gap-y-1 mt-3 h-full overflow-scroll text-sm">
            {issues?.length > 0 && issues.map(issue => {
                return <IssueDetail {...{ issue, onClosing }} key={issue.id} />
            })}
        </div>
    </div>;
}