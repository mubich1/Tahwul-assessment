import RecentActivity from "@/components/dashboard/recent-activity/recent-activity";
import { CommentSection } from "./comments-section";
import { LeadTable } from "./lead-table";

export const EvidenceTab = () => {
  return (
    <>
      <LeadTable />
      <div className="flex my-6 gap-4">
        <CommentSection />
        <div className="min-w-[368]">
          <RecentActivity />
        </div>
      </div>
    </>
  );
};
