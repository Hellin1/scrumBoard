import type { Issue } from "@lib/definitions";
import { useState } from "react";
import IssueDetailModal from "./IssueDetailModal";

export default function IssueDetail({ issue, onClosing }: Readonly<{ issue: Issue, onClosing: () => void }>) {
    const [isOpen, setIsOpen] = useState<boolean>(false);

    function closeModal() {
        setIsOpen(false);
    }

    function openModal() {
        setIsOpen(true);
    }

    return <>
        <ModalTrigger issue={issue} openModal={openModal} />
        {<IssueDetailModal issue={issue} isOpen={isOpen} closeModal={closeModal} onClosing={onClosing} />}
    </>
}

function ModalTrigger({ issue, openModal }: Readonly<{ issue: Issue, openModal: () => void }>) {
    return <button key={issue.id} onClick={openModal} className="rounded-xl min-h-16 flex items-center justify-center bg-linear-to-tl from-gray-50 to-gray-300 hover:bg-blue-500 overflow-hidden">{issue.summary}</button>
}