"use client";
import { useShallow } from 'zustand/shallow';
import { Plus } from 'lucide-react';
import { useCreateModalStore } from "@lib/store/modalStore";
import Modal from "./Modal";

export default function IssueCreateModal({ children }: Readonly<{ children: React.ReactNode }>) {
    const { isOpen, openModal, closeModal } = useCreateModalStore(
        useShallow((state) => ({
            isOpen: state.isOpen,
            openModal: state.openModal,
            closeModal: state.closeModal
        }))
    );

    return <div className="w-full bg-gray-100 my-2 rounded-lg">
        <div className="w-10 ml-auto py-4 flex items-end">
            <button onClick={openModal} className="cursor-pointer"><Plus></Plus></button>
        </div>

        <Modal isOpen={isOpen} close={closeModal} title={"Create"} >
            {children}
        </Modal>
    </div>
}