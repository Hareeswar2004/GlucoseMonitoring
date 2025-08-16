import type { Metadata } from "next"
import { ReportsOverview } from "@/components/reports/reports-overview"
import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import DashboardShell from "@/components/dashboard/dashboard-shell"

export const metadata: Metadata = {
  title: "Reports - GlucoSense AI",
  description: "View and analyze your glucose monitoring reports",
}

export default function ReportsPage() {
  return (
    <DashboardShell>
      <DashboardHeader heading="Reports" text="View and analyze your glucose monitoring history and trends." />
      <ReportsOverview />
    </DashboardShell>
  )
}

