"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { RefreshCw } from "lucide-react"
import { useAuth } from "@/lib/auth"
import { getReadings, getMeals, getActivities } from "@/lib/database"
import { generateInsights } from "@/lib/ai-insights"

export function AIInsights() {
  const [insights, setInsights] = useState<string[]>([])
  const [loading, setLoading] = useState(false)
  const { user } = useAuth()

  const fetchInsights = async () => {
    if (!user) return

    setLoading(true)
    try {
      // Get user data
      const readings = await getReadings(user.uid, "week")
      const meals = await getMeals(user.uid, "week")
      const activities = await getActivities(user.uid, "week")

      // Generate insights
      const generatedInsights = await generateInsights(readings, meals, activities)
      setInsights(generatedInsights)
    } catch (error) {
      console.error("Error generating insights:", error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchInsights()
  }, [user])

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>AI Insights</CardTitle>
            <CardDescription>Personalized recommendations based on your data</CardDescription>
          </div>
          <Button variant="outline" size="icon" onClick={fetchInsights} disabled={loading}>
            <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        {insights.length > 0 ? (
          <ul className="space-y-4">
            {insights.map((insight, index) => (
              <li key={index} className="flex items-start gap-2">
                <div className="mt-1 rounded-full bg-primary/10 p-1">
                  <div className="h-2 w-2 rounded-full bg-primary" />
                </div>
                <p className="text-sm">{insight}</p>
              </li>
            ))}
          </ul>
        ) : (
          <div className="flex h-40 items-center justify-center text-center">
            <p className="text-muted-foreground">
              {loading ? "Analyzing your data..." : "Take more readings to receive personalized insights."}
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

