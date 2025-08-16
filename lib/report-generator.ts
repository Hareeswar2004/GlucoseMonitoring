import type { GlucoseReading, Meal, Activity } from "./types"
import type { DateRange } from "react-day-picker"
import { format } from "date-fns"
import { generateInsights } from "./ai-insights"

interface ReportOptions {
  glucoseData: GlucoseReading[]
  mealData: Meal[]
  activityData: Activity[]
  dateRange: DateRange
  reportType: "daily" | "weekly" | "monthly"
  userName: string
}

export async function generateReport(options: ReportOptions): Promise<void> {
  const { glucoseData, mealData, activityData, dateRange, reportType, userName } = options

  // Generate insights
  const insights = await generateInsights(glucoseData, mealData, activityData)

  // Calculate statistics
  const values = glucoseData.map((r) => r.value)
  const average = values.length ? values.reduce((a, b) => a + b, 0) / values.length : 0
  const min = values.length ? Math.min(...values) : 0
  const max = values.length ? Math.max(...values) : 0
  const inRange = values.filter((v) => v >= 70 && v <= 180).length
  const inRangePercent = values.length ? Math.round((inRange / values.length) * 100) : 0

  // Format date range
  const fromDate = dateRange.from ? format(dateRange.from, "MMM dd, yyyy") : ""
  const toDate = dateRange.to ? format(dateRange.to, "MMM dd, yyyy") : ""
  const dateRangeText = `${fromDate} to ${toDate}`

  // Create report content
  const reportContent = {
    title: `${reportType.charAt(0).toUpperCase() + reportType.slice(1)} Glucose Report`,
    dateRange: dateRangeText,
    userName,
    statistics: {
      average: average.toFixed(1),
      min: min.toFixed(1),
      max: max.toFixed(1),
      timeInRange: `${inRangePercent}%`,
      readingsCount: glucoseData.length,
      mealsCount: mealData.length,
      activitiesCount: activityData.length,
    },
    insights,
    readings: glucoseData.map((r) => ({
      date: format(new Date(r.timestamp), "MMM dd, yyyy"),
      time: format(new Date(r.timestamp), "hh:mm a"),
      value: r.value.toFixed(1),
    })),
    meals: mealData.map((m) => ({
      date: format(new Date(m.timestamp), "MMM dd, yyyy"),
      time: format(new Date(m.timestamp), "hh:mm a"),
      name: m.name,
      carbs: m.carbs,
    })),
    activities: activityData.map((a) => ({
      date: format(new Date(a.timestamp), "MMM dd, yyyy"),
      time: format(new Date(a.timestamp), "hh:mm a"),
      type: a.type,
      duration: a.duration,
      intensity: a.intensity,
    })),
  }

  // In a real app, this would generate a PDF or other document format
  // For this demo, we'll just download a JSON file
  const blob = new Blob([JSON.stringify(reportContent, null, 2)], { type: "application/json" })
  const url = URL.createObjectURL(blob)

  // Create a link and trigger download
  const a = document.createElement("a")
  a.href = url
  a.download = `glucose-report-${format(new Date(), "yyyy-MM-dd")}.json`
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)

  return Promise.resolve()
}

