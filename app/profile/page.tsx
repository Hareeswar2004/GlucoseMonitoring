import type { Metadata } from "next"
import { ProfileForm } from "@/components/profile/profile-form"
import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import DashboardShell from "@/components/dashboard/dashboard-shell"

export const metadata: Metadata = {
  title: "Profile - GlucoSense AI",
  description: "Manage your profile and preferences",
}

export default function ProfilePage() {
  return (
    <DashboardShell>
      <DashboardHeader heading="Profile" text="Manage your account settings and preferences." />
      <div className="grid gap-10">
        <ProfileForm />
      </div>
    </DashboardShell>
  )
}

