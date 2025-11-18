import { create } from "zustand";

type MockUserInfo = {
    userId: string;
};

export const useMockUserInfoStore = create<MockUserInfo>((set) => ({
    userId: "691388f55672f77dca1f20b6"
}));