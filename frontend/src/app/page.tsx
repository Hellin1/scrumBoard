"use server";
import IssueCreateWrapper from "@components/IssueCreateWrapper";
import IssueCreateModal from "@components/IssueCreateModal";
import ScrumBoard from "@components/ScrumBoard";

export default async function Home() {
  return (
    <div className="page w-[800px] max-h-screen mx-auto bg-white">
      <IssueCreateModal>
        <IssueCreateWrapper />
      </IssueCreateModal>

      <ScrumBoard></ScrumBoard>
    </div>
  );
}