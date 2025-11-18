"use client";
import type { CommentCreateRequest, Issue, IssueDetail, IssueDeleteRequest, CommentListDto, StatusChangeRequest } from "@lib/definitions";
import { useState, useRef, useEffect } from "react";
import { useShallow } from "zustand/shallow";
import { Id, toast } from 'react-toastify';
import Swal from 'sweetalert2';
import { useIssueStore } from "@lib/store/issueStore";
import { useMockUserInfoStore } from "@lib/store/mockUserStore";
import { truncate, formatTimeAgo } from "@lib/utils";
import { request } from "@lib/request";
import SelectElementEdit from "./SelectElementEdit";
import Modal from "./Modal";

function editStatusText(text: string) {
    switch (text) {
        case "ToDo":
            return "To Do";
        case "InProgress":
            return "In Progress";
        default:
            return text;
    }
}

export default function IssueDetailModal({ issue, isOpen, closeModal, onClosing }: Readonly<{ issue: Issue, isOpen: boolean, closeModal: () => void, onClosing: () => void }>) {
    const { issueStatuses, setIsUpdated, refreshUserIssues } = useIssueStore(
        useShallow((state) => ({
            issueStatuses: state.statuses,
            setIsUpdated: state.setIsUpdated,
            refreshUserIssues: state.refreshUserIssues
        }))
    );

    const userId = useMockUserInfoStore((state) => state.userId);

    const [issueDetail, setIssueDetail] = useState<IssueDetail | null>(null);
    const [loading, setLoading] = useState(true);

    const newContentRef = useRef<HTMLInputElement>(null);
    const statusRef = useRef<HTMLSelectElement>(null);

    useEffect(() => {
        fetchIssueDetail();
    }, [issue.id]);


    async function fetchIssueDetail() {
        try {
            const data: IssueDetail = await request.get(`/api/issue/${issue.id}`);
            setIssueDetail(data);
        }
        catch (error) {
            console.error("Error occured while fetching issue detail. For more information : " + error);
            toast.error("Couldn't fetch issue detail");
        }
        finally {
            setLoading(false);
        }
    }

    async function handleStatusChange(e: React.ChangeEvent<HTMLSelectElement>) {
        const statusChangeReq: StatusChangeRequest = {
            issueId: issue.id,
            newStatus: statusRef.current?.value || ""
        };

        try {
            await request.patch("/api/issue", {
                body: JSON.stringify(statusChangeReq)
            });

            setIsUpdated(true);
        }
        catch (error) {
            console.error("Error occured while updating issue status. For more detail: " + error);
            toast.error("Failed to Change Status");
        }
    }

    async function handleAddNewComment(event: React.KeyboardEvent<HTMLInputElement>) {
        if (event.key !== "Enter")
            return;

        const toastId = toast.loading("Creating new comment...");

        const newComment: CommentCreateRequest = {
            issueId: issue.id,
            userId: userId,
            content: newContentRef?.current?.value || "",
        };

        try {
            await request.post("/api/issue/comment", {
                body: JSON.stringify(newComment)
            });

            const commentDto: CommentListDto = {
                id: crypto.randomUUID(),
                userName: "",
                ...newComment
            };

            setIssueDetail(prev => ({
                ...prev!,
                comments: [commentDto, ...prev!.comments],
            }));

            toast.update(toastId, {
                render: "Comment created",
                type: "success",
                isLoading: false,
                autoClose: 1000,
            });

            newContentRef.current!.value = "";
        }
        catch (error) {
            console.error("Error occured while trying to create new comment: ", error);

            toast.update(toastId, {
                render: "Failed to create comment",
                type: "error",
                isLoading: false,
                autoClose: 2000,
            });
        }
    }

    async function promptDeleteConfirmation() {
        const result = await Swal.fire({
            title: "Are you sure you want to delete this issue?",
            showCancelButton: true,
            confirmButtonText: "Delete",
            icon: "question"
        });

        if (result.isConfirmed)
            await deleteIssue();
    }

    async function deleteIssue() {
        const toastId = toast.loading("Deleting issue...");

        const deleteReq: IssueDeleteRequest = {
            issueId: issue.id
        };

        try {
            await request.delete(`/api/issue`, {
                body: JSON.stringify(deleteReq)
            })

            await finalizeDeleteOperation(toastId);
        } catch (err) {
            console.error("Error occured while trying to delete issue: ", err);

            toast.update(toastId, {
                render: "Failed to delete issue",
                type: "error",
                isLoading: false,
                autoClose: 2000,
            });
        }

    }

    async function finalizeDeleteOperation(toastId: Id) {
        toast.update(toastId, {
            render: "Delete successful",
            type: "success",
            isLoading: false,
            autoClose: 2000,
        });

        await refreshUserIssues(userId);
        closeModal();
    }

    if (loading) {
        return (
            <Modal isOpen={isOpen} close={closeModal} title="Loading..." onClosing={onClosing}>
                <div className="w-md sm:w-xl md:w-2xl lg:w-4xl xl:w-5xl min-h-[400px] max-h-[80vh] overflow-auto">
                    <div className="p-4">Loading...</div>
                </div>
            </Modal>
        );
    }

    if (!issueDetail) {
        return (
            <Modal isOpen={isOpen} close={closeModal} title="No data" onClosing={onClosing}>
                <div className="w-md sm:w-xl md:w-2xl lg:w-4xl xl:w-5xl min-h-[400px] max-h-[80vh] overflow-auto">
                    <div className="p-4">Couldn’t load issue details.</div>
                </div>
            </Modal>
        );
    }

    return <div className="modal text-start font-normal">
        <Modal
            isOpen={isOpen}
            close={closeModal}
            title={truncate(issueDetail?.summary || "", 90)}
            onClosing={onClosing}
        >
            <div className="w-md sm:w-xl md:w-2xl lg:w-4xl xl:w-5xl min-h-[330px] max-h-[80vh] overflow-hidden">
                <div className="flex gap-x-4 ">
                    {/* Content */}
                    <div className="p-3 border border-gray-200 rounded-lg w-4/6 h-[80vh] flex flex-col">
                        <div className="overflow-auto break-all min-h-12 pr-4">
                            {issueDetail.description}
                        </div>
                        <div className="mt-auto rounded-lg p-3 pb-0">
                            Comments
                            <div>
                                <input type="text" placeholder="Add a comment" ref={newContentRef} onKeyDown={handleAddNewComment} className="border border-gray-300 shadow  rounded-lg w-full h-10 p-2" />
                            </div>
                            <hr className="text-gray-300 mt-2" />
                            <div className="p-2 rounded-lg max-h-18 overflow-auto mb-0 pb-0">
                                {(!issueDetail?.comments || issueDetail.comments.length == 0) && <div className="m-1 p-2 ml-0 rounded-lg border border-gray-100 ">
                                    <div className="w-full h-full flex flex-col">
                                        <div className="break-all">Quite empty.....</div>
                                    </div>
                                </div>}
                                {issueDetail.comments?.map((comment, id) => (
                                    <div className="m-1 p-2 ml-0 rounded-lg border border-gray-100 " key={comment.id}>
                                        <div className="w-full h-full flex flex-col">
                                            <div className="break-all">{comment.content}</div>
                                            {comment.userName && <div className="ml-auto text-xs p-0">-{comment.userName}</div>}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>


                    {/* SideBar Action*/}
                    <div className="w-2/6 flex flex-col gap-y-2 h-full">
                        <div className="w-fit text-center py-2 px-4 rounded-lg">
                            <SelectElementEdit
                                textModifier={editStatusText}
                                ref={statusRef}
                                selected={issueDetail.status}
                                elements={issueStatuses}
                                onChange={handleStatusChange}
                                className="bg-gray-400 text-white font-semibold border-0 w-fit"
                            />
                        </div>

                        <div className="p-4 flex flex-col border rounded-lg h-[65vh]  border-gray-300  ">
                            Details
                            <div className="text-sm">
                                <hr />
                                <div className="mt-4"></div>
                                <div className="flex py-2">
                                    <div className="w-1/2">Assignee</div>
                                    <div className="ml-auto w-1/2 border rounded-lg px-2 bg-gray-200 border-gray-100 ">{issueDetail.assigneeName}</div>
                                </div>
                                <div className="flex py-2">
                                    <div className="w-1/2">Parent</div>
                                    <div className="ml-auto w-1/2 border rounded-lg px-2 bg-gray-200 border-gray-100 "></div>
                                </div>
                            </div>
                            <div className="mt-auto">
                                <button onClick={promptDeleteConfirmation} className="ml-auto flex border border-gray-300 bg-gray-50 px-2 py-1 text-xs rounded-lg">
                                    Delete
                                </button>
                            </div>
                        </div>

                        <div className="text-sm mt-auto">
                            <div>Created {formatTimeAgo(issueDetail.createdAt)}</div>
                            {issueDetail.updatedAt && <div>Updated {formatTimeAgo(issueDetail.updatedAt)}</div>}
                        </div>
                    </div>
                </div>
            </div>
        </Modal>
    </div>
}