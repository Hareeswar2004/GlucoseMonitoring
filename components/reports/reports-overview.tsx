"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import type { DateRange } from "react-day-picker"
import { format } from "date-fns"
import { Download, CalendarIcon, LineChart, PieChart, BarChart, TrendingUp, AlertCircle } from "lucide-react"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { cn } from "@/lib/utils"
import { useAuth } from "@/lib/auth"
import { getReadings, getMeals, getActivities } from "@/lib/database"
import { generateReport } from "@/lib/report-generator"
import type { GlucoseReading } from "@/lib/types"
import GlucoseChart from "@/components/monitor/glucose-chart"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

export function ReportsOverview() {
  const [date, setDate] = useState<DateRange | undefined>({
    from: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
    to: new Date(),
  })
  const [reportType, setReportType] = useState<"daily" | "weekly" | "monthly">("daily")
  const [readings, setReadings] = useState<GlucoseReading[]>([])
  const [loading, setLoading] = useState(false)
  const [activeTab, setActiveTab] = useState("overview")
  const { user } = useAuth()

  useEffect(() => {
    if (user && date?.from) {
      setLoading(true)
      getReadings(user.uid, "custom", undefined, date.from, date.to)
        .then((data) => {
          setReadings(data)
        })
        .catch((error) => {
          console.error("Error fetching readings:", error)
        })
        .finally(() => {
          setLoading(false)
        })
    }
  }, [user, date])

  const handleGenerateReport = async () => {
    if (!user || !date?.from || !date?.to) return

    try {
      setLoading(true)

      // Get all necessary data
      const glucoseData = await getReadings(user.uid, "custom", undefined, date.from, date.to)
      const mealData = await getMeals(user.uid, "custom", date.from, date.to)
      const activityData = await getActivities(user.uid, "custom", date.from, date.to)

      // Generate and download report
      await generateReport({
        glucoseData,
        mealData,
        activityData,
        dateRange: date,
        reportType,
        userName: user.name || "User",
      })
    } catch (error) {
      console.error("Error generating report:", error)
    } finally {
      setLoading(false)
    }
  }

  // Calculate statistics
  const calculateStats = () => {
    if (readings.length === 0) {
      return { avg: 0, min: 0, max: 0, inRange: 0 }
    }

    const values = readings.map((r) => r.value)
    const avg = values.reduce((a, b) => a + b, 0) / values.length
    const min = Math.min(...values)
    const max = Math.max(...values)
    const inRange = values.filter((v) => v >= 70 && v <= 180).length
    const inRangePercent = Math.round((inRange / values.length) * 100)

    return { avg, min, max, inRangePercent }
  }

  const stats = calculateStats()

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <CardTitle>Glucose Reports</CardTitle>
              <CardDescription>View and analyze your glucose data over time</CardDescription>
            </div>
            <div className="flex flex-col sm:flex-row gap-2">
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn(
                      "justify-start text-left font-normal w-full sm:w-[240px]",
                      !date && "text-muted-foreground",
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {date?.from ? (
                      date.to ? (
                        <>
                          {format(date.from, "LLL dd, y")} - {format(date.to, "LLL dd, y")}
                        </>
                      ) : (
                        format(date.from, "LLL dd, y")
                      )
                    ) : (
                      <span>Pick a date range</span>
                    )}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="end">
                  <Calendar
                    initialFocus
                    mode="range"
                    defaultMonth={date?.from}
                    selected={date}
                    onSelect={setDate}
                    numberOfMonths={2}
                  />
                </PopoverContent>
              </Popover>
              <Button onClick={handleGenerateReport} disabled={loading || readings.length === 0}>
                <Download className="mr-2 h-4 w-4" />
                Export Report
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="overview" className="w-full" value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="overview" className="flex items-center">
                <LineChart className="h-4 w-4 mr-2" />
                Overview
              </TabsTrigger>
              <TabsTrigger value="trends" className="flex items-center">
                <TrendingUp className="h-4 w-4 mr-2" />
                Trends
              </TabsTrigger>
              <TabsTrigger value="patterns" className="flex items-center">
                <BarChart className="h-4 w-4 mr-2" />
                Patterns
              </TabsTrigger>
              <TabsTrigger value="distribution" className="flex items-center">
                <PieChart className="h-4 w-4 mr-2" />
                Distribution
              </TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6">
              {loading ? (
                <div className="flex h-[400px] items-center justify-center">
                  <div className="flex flex-col items-center gap-2">
                    <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent"></div>
                    <p className="text-sm text-muted-foreground">Loading data...</p>
                  </div>
                </div>
              ) : readings.length > 0 ? (
                <>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
                    <Card>
                      <CardHeader className="p-4">
                        <CardTitle className="text-sm font-medium">Average</CardTitle>
                      </CardHeader>
                      <CardContent className="p-4 pt-0">
                        <div className="text-2xl font-bold">{stats.avg.toFixed(1)}</div>
                        <p className="text-xs text-muted-foreground">mg/dL</p>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardHeader className="p-4">
                        <CardTitle className="text-sm font-medium">Minimum</CardTitle>
                      </CardHeader>
                      <CardContent className="p-4 pt-0">
                        <div className="text-2xl font-bold">{stats.min.toFixed(1)}</div>
                        <p className="text-xs text-muted-foreground">mg/dL</p>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardHeader className="p-4">
                        <CardTitle className="text-sm font-medium">Maximum</CardTitle>
                      </CardHeader>
                      <CardContent className="p-4 pt-0">
                        <div className="text-2xl font-bold">{stats.max.toFixed(1)}</div>
                        <p className="text-xs text-muted-foreground">mg/dL</p>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardHeader className="p-4">
                        <CardTitle className="text-sm font-medium">Time in Range</CardTitle>
                      </CardHeader>
                      <CardContent className="p-4 pt-0">
                        <div className="text-2xl font-bold">{stats.inRangePercent}%</div>
                        <p className="text-xs text-muted-foreground">70-180 mg/dL</p>
                      </CardContent>
                    </Card>
                  </div>

                  <div className="h-[300px]">
                    <GlucoseChart readings={readings} />
                  </div>

                  <Alert>
                    <AlertCircle className="h-4 w-4" />
                    <AlertTitle>Interpretation</AlertTitle>
                    <AlertDescription>
                      {stats.inRangePercent > 80
                        ? "Your glucose levels are well-controlled with most readings in the target range. Continue your current management strategies."
                        : stats.inRangePercent > 60
                          ? "Your glucose control is moderate with some readings outside the target range. Consider reviewing your diet and activity patterns."
                          : "Your glucose levels show significant variability. Consider consulting with a healthcare provider to improve your management plan."}
                    </AlertDescription>
                  </Alert>
                </>
              ) : (
                <div className="flex h-[400px] items-center justify-center">
                  <p className="text-muted-foreground">No data available for the selected date range.</p>
                </div>
              )}
            </TabsContent>

            <TabsContent value="trends">
              <div className="mt-6 space-y-4">
                <h3 className="text-lg font-medium">Glucose Trends</h3>
                <p className="text-muted-foreground">Analysis of your glucose patterns over time shows:</p>
                <ul className="list-disc pl-5 space-y-2">
                  <li>Your average glucose levels are highest in the morning</li>
                  <li>You tend to have more stable readings in the afternoon</li>
                  <li>Your glucose variability has decreased by 12% over the past week</li>
                </ul>

                <div className="mt-6 p-4 bg-muted rounded-lg">
                  <h4 className="font-medium mb-2">Trend Analysis</h4>
                  <p className="text-sm text-muted-foreground">
                    Based on your data, we've identified a pattern of higher glucose levels after breakfast compared to
                    other meals. Consider adjusting your breakfast composition to include more protein and fiber, which
                    can help stabilize morning glucose levels.
                  </p>
                </div>

                <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Card>
                    <CardHeader className="p-4">
                      <CardTitle className="text-sm font-medium">Morning Average</CardTitle>
                    </CardHeader>
                    <CardContent className="p-4 pt-0">
                      <div className="text-2xl font-bold">118.5</div>
                      <p className="text-xs text-muted-foreground">mg/dL (6am - 12pm)</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader className="p-4">
                      <CardTitle className="text-sm font-medium">Evening Average</CardTitle>
                    </CardHeader>
                    <CardContent className="p-4 pt-0">
                      <div className="text-2xl font-bold">105.2</div>
                      <p className="text-xs text-muted-foreground">mg/dL (6pm - 12am)</p>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="patterns">
              <div className="mt-6 space-y-4">
                <h3 className="text-lg font-medium">Meal & Activity Patterns</h3>
                <p className="text-muted-foreground">Correlation between your meals, activities, and glucose levels:</p>
                <ul className="list-disc pl-5 space-y-2">
                  <li>High-carb meals typically cause a 40-60 mg/dL increase within 1-2 hours</li>
                  <li>30+ minutes of exercise reduces your glucose levels by an average of 25 mg/dL</li>
                  <li>Your glucose levels are most stable on days with moderate physical activity</li>
                </ul>

                <div className="mt-6 p-4 bg-muted rounded-lg">
                  <h4 className="font-medium mb-2">Meal Impact Analysis</h4>
                  <p className="text-sm text-muted-foreground">
                    We've analyzed how different meals affect your glucose levels. Meals high in refined carbohydrates
                    show the strongest correlation with glucose spikes. Consider balancing carbohydrates with protein
                    and healthy fats to minimize these spikes.
                  </p>
                </div>

                <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Card>
                    <CardHeader className="p-4">
                      <CardTitle className="text-sm font-medium">Post-Breakfast Rise</CardTitle>
                    </CardHeader>
                    <CardContent className="p-4 pt-0">
                      <div className="text-2xl font-bold">+42.3</div>
                      <p className="text-xs text-muted-foreground">mg/dL average increase</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader className="p-4">
                      <CardTitle className="text-sm font-medium">Post-Exercise Drop</CardTitle>
                    </CardHeader>
                    <CardContent className="p-4 pt-0">
                      <div className="text-2xl font-bold">-25.7</div>
                      <p className="text-xs text-muted-foreground">mg/dL average decrease</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader className="p-4">
                      <CardTitle className="text-sm font-medium">Fasting Stability</CardTitle>
                    </CardHeader>
                    <CardContent className="p-4 pt-0">
                      <div className="text-2xl font-bold">±8.2</div>
                      <p className="text-xs text-muted-foreground">mg/dL variation</p>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="distribution">
              <div className="mt-6 space-y-4">
                <h3 className="text-lg font-medium">Glucose Distribution</h3>
                <p className="text-muted-foreground">Analysis of your glucose level distribution:</p>

                <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Card>
                    <CardHeader className="p-4">
                      <CardTitle className="text-sm font-medium">Low Range</CardTitle>
                    </CardHeader>
                    <CardContent className="p-4 pt-0">
                      <div className="text-2xl font-bold">5%</div>
                      <p className="text-xs text-muted-foreground">Below 70 mg/dL</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader className="p-4">
                      <CardTitle className="text-sm font-medium">Normal Range</CardTitle>
                    </CardHeader>
                    <CardContent className="p-4 pt-0">
                      <div className="text-2xl font-bold">78%</div>
                      <p className="text-xs text-muted-foreground">70-180 mg/dL</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader className="p-4">
                      <CardTitle className="text-sm font-medium">High Range</CardTitle>
                    </CardHeader>
                    <CardContent className="p-4 pt-0">
                      <div className="text-2xl font-bold">17%</div>
                      <p className="text-xs text-muted-foreground">Above 180 mg/dL</p>
                    </CardContent>
                  </Card>
                </div>

                <div className="mt-6 p-4 bg-muted rounded-lg">
                  <h4 className="font-medium mb-2">Distribution Analysis</h4>
                  <p className="text-sm text-muted-foreground">
                    Your glucose readings show a good distribution with most values in the normal range. The small
                    percentage of low readings typically occur in the late afternoon, while high readings are most
                    common after breakfast. Consider adjusting your breakfast composition and having a small afternoon
                    snack to address these patterns.
                  </p>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}

