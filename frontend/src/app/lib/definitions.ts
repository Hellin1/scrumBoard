export type IssueCreateRequest = {
    workType: string;
    priority: string | null; 
    status: string;
    summary: string;
    description: string;
    assigneeId: string | null;
    parentId: string | null;
};

export type IssuesByStatus = {
    todo: Issue[];
    inProgress: Issue[];
    testing: Issue[];
    done: Issue[];
};

export type Issue = {
    id: string;
    workType: string;
    status: string;
    summary: string;
    description: string;
    assigneeId: string;
};

export type IssueDetail = {
    id: string;
    assigneeId: string;
    assigneeName: string;
    workType: string;
    status: string;
    summary: string;
    description: string;
    comments: CommentListDto[];
    startDate: string | null;
    createdAt: string | null;
    updatedAt: string | null;
}

export type IssueData = {
    issueTypes: IssueType[],
    issueStatuses: IssueStatus[],
    assignees: ListUserDto[]
}


export type ListUserDto = {
    id: string;
    name: string;
    email: string;
}

export type IssueStatus = {
    id: string;
    name: string;
}


export type IssueType = {
    id: string;
    name: string;
}

export type CommentListDto = {
    id: string;
    userId: string;
    userName: string;
    issueId: string;
    content: string;
};

export type StatusChangeRequest = {
    issueId: string;
    newStatus: string;
};

export type CommentCreateRequest = {
    userId: string;
    issueId: string;
    content: string;
};


export type IssueDeleteRequest = {
    issueId: string;
};