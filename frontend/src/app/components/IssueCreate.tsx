"use client";
import type { IssueCreateRequest, IssueData } from "@lib/definitions";
import { Id, toast } from 'react-toastify';
import { useRef } from "react";
import { truncate } from "@lib/utils";
import { useIssueStore } from "@lib/store/issueStore";
import { useCreateModalStore } from "@lib/store/modalStore";
import { useMockUserInfoStore } from "@lib/store/mockUserStore";
import { request } from "@lib/request";
import TextAreaElement from "./TextAreaElement";
import SelectElementCreate from "./SelectElementCreate";
import InputElement from "./InputElement";

export default function IssueCreate({ issueData }: Readonly<{ issueData: IssueData }>) {
    const userId = useMockUserInfoStore((state) => state.userId);
    const refreshUserIssues = useIssueStore((state) => state.refreshUserIssues);
    const closeModal = useCreateModalStore((state) => state.closeModal);

    const workTypeRef = useRef<HTMLSelectElement>(null);
    const statusRef = useRef<HTMLSelectElement>(null);
    const assigneeRef = useRef<HTMLSelectElement>(null);
    const parentRef = useRef<HTMLSelectElement>(null);
    const summaryRef = useRef<HTMLInputElement>(null);
    const descriptionRef = useRef<HTMLTextAreaElement>(null);

    async function handleIssueCreate() {
        if (!summaryRef.current?.value?.trim()) {
            toast.error("Summary is required");
            return;
        }

        const newIssue: IssueCreateRequest = {
            workType: workTypeRef.current?.value || "",
            priority: null,
            status: statusRef.current?.value || "",
            summary: summaryRef.current?.value || "",
            description: descriptionRef.current?.value || "",
            assigneeId: assigneeRef.current?.value || "",
            parentId: null
        };

        const toastId = toast.loading("Creating new issue...");
        try {
            await request.post(`/api/issue`, {
                body: JSON.stringify(newIssue),
                throwOnError: true
            });

            await finalizeIssueCreation(newIssue.summary, toastId);
        } catch (err) {
            console.error("Failed to create issue: ", err);

            toast.update(toastId, {
                render: "Failed to create issue",
                type: "error",
                isLoading: false,
                autoClose: 2000,
            });
        }
    }

    async function finalizeIssueCreation(issueName: string, toastId: Id) {
        const truncated = issueName ? truncate(issueName, 15) : null;
        const message = truncated ? `New Issue Created (${truncated})` : "New Issue Created";

        toast.update(toastId, {
            render: message,
            type: "success",
            isLoading: false,
            autoClose: 2000,
        });

        closeModal();
        await refreshUserIssues(userId);
    }


    return <div className="bg-gray-100 rounded-lg w-md sm:w-xl md:w-2xl lg:w-4xl xl:w-5xl min-h-[570px] overflow-hidden flex flex-col items-start p-4 gap-y-2 px-6">
        <div>
            <div>
                Work type
            </div>
            <SelectElementCreate ref={workTypeRef} elements={issueData.issueTypes} />
        </div>
        <hr />
        <div>
            <div>
                Status
            </div>
            <SelectElementCreate ref={statusRef} elements={issueData.issueStatuses} />
        </div>

        <div className="w-full">
            <div>
                Summary
            </div>
            <InputElement ref={summaryRef} />
        </div>

        <div className="w-full">
            <div>
                Description
            </div>
            <TextAreaElement ref={descriptionRef} className="min-h-24" />
        </div>

        <div className="w-full">
            <div>
                Assignee
            </div>
            <SelectElementCreate ref={assigneeRef} elements={issueData.assignees} />
        </div>

        <div className="w-full">
            <div>
                Parent
            </div>
            <SelectElementCreate ref={parentRef} elements={[]} />
        </div>

        <div className="mt-auto mb-5 w-full flex justify-end gap-x-2">
            <button className="rounded-xl p-2 px-5
          bg-white text-black text-sm font-medium
          hover:bg-red-600 hover:text-white active:bg-blue-800
          focus:outline-none focus:ring-2 focus:ring-blue-500" onClick={closeModal}>Cancel</button>
            <button className="rounded-xl p-2 px-5
          bg-blue-600 text-white text-sm font-medium
          hover:bg-green-600 active:bg-blue-800
          focus:outline-none focus:ring-2 focus:ring-blue-500" onClick={handleIssueCreate}>Create</button>
        </div>
    </div>
}