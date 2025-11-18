import { create } from "zustand";
import { IssuesByStatus, IssueStatus } from "../definitions";

type IssueStore = {
    statuses: IssueStatus[];
    userIssues: IssuesByStatus;
    isUpdated: boolean;
    setIsUpdated: (value: boolean) => void;
    setStatuses: (data: IssueStatus[]) => void;
    setUserIssues: (data: IssuesByStatus) => void;
    refreshUserIssues: (userId: string) => Promise<void>;
}

export const useIssueStore = create<IssueStore>((set) => ({
    statuses: [],
    userIssues: {
        inProgress: [],
        testing: [],
        todo: [],
        done: []
    },
    loading: false,
    isUpdated: false,
    setIsUpdated: (value: boolean) => {
        set({isUpdated: value});
    },
    setUserIssues: (data: IssuesByStatus) => {
        set({ userIssues: data });
    },
    setStatuses: (data: IssueStatus[]) => {
        set({ statuses: data });
    },
    refreshUserIssues: async (userId: string) => {
        const userIssuesReq = await fetch(`/api/issue?userId=${userId}`);
        const userIssues = await userIssuesReq.json();
        set({ userIssues: userIssues })
    }
}));