import type { Metadata } from "next"
import DashboardShell from "@/components/dashboard/dashboard-shell"
import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { GlucoseOverview } from "@/components/dashboard/glucose-overview"
import { RecentReadings } from "@/components/dashboard/recent-readings"
import { MealTracker } from "@/components/dashboard/meal-tracker"
import { ActivityLog } from "@/components/dashboard/activity-log"
import { AIInsights } from "@/components/dashboard/ai-insights"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Activity, ArrowRight, Calendar, LineChart, Utensils } from "lucide-react"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Dashboard - GlucoSense AI",
  description: "Monitor and manage your glucose levels with AI-powered insights",
}

export default function DashboardPage() {
  return (
    <DashboardShell>
      <DashboardHeader heading="Dashboard" text="Monitor your glucose levels and get personalized insights.">
        <Link href="/monitor">
          <Button>
            <Activity className="mr-2 h-4 w-4" />
            Take Reading
          </Button>
        </Link>
      </DashboardHeader>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <Link href="/monitor" className="block">
          <Card className="h-full hover:bg-muted/50 transition-colors">
            <CardContent className="p-4 flex items-center space-x-4">
              <div className="rounded-full bg-primary/10 p-2">
                <Activity className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="font-medium">Monitor</h3>
                <p className="text-sm text-muted-foreground">Take a glucose reading</p>
              </div>
              <ArrowRight className="h-4 w-4 ml-auto text-muted-foreground" />
            </CardContent>
          </Card>
        </Link>

        <Link href="/reports" className="block">
          <Card className="h-full hover:bg-muted/50 transition-colors">
            <CardContent className="p-4 flex items-center space-x-4">
              <div className="rounded-full bg-primary/10 p-2">
                <LineChart className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="font-medium">Reports</h3>
                <p className="text-sm text-muted-foreground">View detailed analytics</p>
              </div>
              <ArrowRight className="h-4 w-4 ml-auto text-muted-foreground" />
            </CardContent>
          </Card>
        </Link>

        <Link href="/dashboard?tab=meals" className="block">
          <Card className="h-full hover:bg-muted/50 transition-colors">
            <CardContent className="p-4 flex items-center space-x-4">
              <div className="rounded-full bg-primary/10 p-2">
                <Utensils className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="font-medium">Meals</h3>
                <p className="text-sm text-muted-foreground">Log your food intake</p>
              </div>
              <ArrowRight className="h-4 w-4 ml-auto text-muted-foreground" />
            </CardContent>
          </Card>
        </Link>

        <Link href="/dashboard?tab=activities" className="block">
          <Card className="h-full hover:bg-muted/50 transition-colors">
            <CardContent className="p-4 flex items-center space-x-4">
              <div className="rounded-full bg-primary/10 p-2">
                <Calendar className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="font-medium">Activities</h3>
                <p className="text-sm text-muted-foreground">Track your exercise</p>
              </div>
              <ArrowRight className="h-4 w-4 ml-auto text-muted-foreground" />
            </CardContent>
          </Card>
        </Link>
      </div>

      <div className="grid gap-4 md:gap-8 lg:grid-cols-2 xl:grid-cols-3">
        <GlucoseOverview className="xl:col-span-2" />
        <AIInsights />
      </div>

      <div className="grid gap-4 md:gap-8 lg:grid-cols-2 mt-8">
        <RecentReadings />
        <div className="space-y-4 md:space-y-8">
          <MealTracker />
          <ActivityLog />
        </div>
      </div>
    </DashboardShell>
  )
}

