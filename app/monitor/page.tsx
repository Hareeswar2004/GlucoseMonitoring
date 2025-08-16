import type { Metadata } from "next"
import { GlucoseMonitor } from "@/components/glucose-monitor"
import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import DashboardShell from "@/components/dashboard/dashboard-shell"
import { Card, CardContent } from "@/components/ui/card"
import { AlertCircle, Info } from "lucide-react"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

export const metadata: Metadata = {
  title: "Monitor - GlucoSense AI",
  description: "Take a glucose reading using your smartphone camera",
}

export default function MonitorPage() {
  return (
    <DashboardShell>
      <DashboardHeader
        heading="Glucose Monitor"
        text="Take a reading using your smartphone camera and get instant results."
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="flex justify-center">
            <GlucoseMonitor />
          </div>
        </div>

        <div className="space-y-6">
          <Card>
            <CardContent className="pt-6">
              <h3 className="text-lg font-medium mb-3">How to Take a Reading</h3>
              <ol className="space-y-3 list-decimal list-inside text-muted-foreground">
                <li>Ensure you're in a well-lit environment</li>
                <li>Clean your fingertip to remove any oils or dirt</li>
                <li>Place your fingertip over both the camera and flashlight</li>
                <li>Apply gentle, consistent pressure</li>
                <li>Hold still for at least 30 seconds</li>
                <li>Wait for the reading to complete</li>
              </ol>
            </CardContent>
          </Card>

          <Alert>
            <Info className="h-4 w-4" />
            <AlertTitle>Best Practices</AlertTitle>
            <AlertDescription>
              For the most accurate readings, take measurements at consistent times each day, preferably before meals
              and 2 hours after meals. This helps establish your glucose patterns.
            </AlertDescription>
          </Alert>

          <Alert variant="warning">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Important Note</AlertTitle>
            <AlertDescription>
              This technology is still experimental. For medical decisions, always use traditional glucose monitoring
              methods and consult with healthcare professionals.
            </AlertDescription>
          </Alert>
        </div>
      </div>
    </DashboardShell>
  )
}

