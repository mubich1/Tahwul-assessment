"use client";
import { AuditChart } from "@/components/dashboard/charts/audit-chart";
import { ComplianceChart } from "@/components/dashboard/charts/compilance-chart";
import PerformanceChart from "@/components/dashboard/charts/performance-chart";
import PerspectiveLeaders from "@/components/dashboard/perspective-leaders/perspective-leaders";
import ProgressCards from "@/components/dashboard/progress-cards/progress-cards";
import ProgressStatus from "@/components/dashboard/progress-status/progress-status";
import RecentActivity from "@/components/dashboard/recent-activity/recent-activity";
import TimelineSection from "@/components/dashboard/timeline-section/timeline-section";

export default function DashboardPage() {
  return (
    <>
      <TimelineSection />
      <ProgressCards />
      <ProgressStatus />
      <div className="my-8 flex justify-between gap-4">
        <ComplianceChart score={65} labelText="Basic Standards 2025" />
        <PerspectiveLeaders />
        <RecentActivity />
      </div>
      <div className="flex justify-between gap-4">
      <PerformanceChart />
      <AuditChart score={80} labelText="Readiness Level"/>
      </div>

    </>
  );
}
