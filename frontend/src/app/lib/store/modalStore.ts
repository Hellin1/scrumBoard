import { create } from "zustand";

type CreateModalStore = {
    isOpen: boolean;
    openModal: () => void;
    toggleModal: () => void;
    closeModal: () => void;
};

type EditModalStore = {
    isOpen: boolean;
    id: string | null;
    isEdited: boolean;
    openModal: (id?: string) => void;
    toggleModal: (id?: string) => void;
    closeModal: () => void;
    setIsEdited: (value: boolean) => void;
};


export const useCreateModalStore = create<CreateModalStore>((set) => ({
    isOpen: false,
    openModal: () => {
        set(({ isOpen: true }));
    },
    toggleModal: () => {
        set((state) => ({ isOpen: !state.isOpen }));
    },
    closeModal: () => {
        set(({ isOpen: false }));
    }
}));


export const useEditModalStore = create<EditModalStore>((set) => ({
    isOpen: false,
    id: null,
    isEdited: false,
    openModal: (id?: string) => {
        set({ isOpen: true, id: id });
    },
    toggleModal: (id?: string) => {
        set((state) => ({ isOpen: !state.isOpen }));
        if (id != undefined || id != null) {
            set({ id: id })
        }
    },
    closeModal: () => {
        set(({ isOpen: false }));
    },
    setIsEdited: (value) => {
        set(({ isEdited: value }))
    }
}));