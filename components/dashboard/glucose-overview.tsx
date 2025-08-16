"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Line, LineChart, XAxis, YAxis, CartesianGrid, ResponsiveContainer, ReferenceLine } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/lib/auth"
import { getReadings } from "@/lib/database"
import type { GlucoseReading } from "@/lib/types"
import { formatDate, formatTime } from "@/lib/utils"
import { Activity } from "lucide-react"
import Link from "next/link"

interface GlucoseOverviewProps {
  className?: string
}

export function GlucoseOverview({ className }: GlucoseOverviewProps) {
  const [readings, setReadings] = useState<GlucoseReading[]>([])
  const [timeRange, setTimeRange] = useState<"day" | "week" | "month">("day")
  const [loading, setLoading] = useState(true)
  const { user } = useAuth()

  useEffect(() => {
    if (user) {
      setLoading(true)
      getReadings(user.uid, timeRange)
        .then((data) => {
          setReadings(data)
          setLoading(false)
        })
        .catch((error) => {
          console.error("Error fetching readings:", error)
          setLoading(false)
        })
    } else {
      setLoading(false)
    }
  }, [user, timeRange])

  // Format data for the chart
  const chartData = readings.map((reading) => ({
    time: formatTime(reading.timestamp),
    date: formatDate(reading.timestamp),
    glucose: reading.value,
    timestamp: new Date(reading.timestamp).getTime(),
  }))

  // Sort by timestamp to ensure chronological order
  chartData.sort((a, b) => a.timestamp - b.timestamp)

  // Calculate average, min, max
  const values = readings.map((r) => r.value)
  const average = values.length ? values.reduce((a, b) => a + b, 0) / values.length : 0
  const min = values.length ? Math.min(...values) : 0
  const max = values.length ? Math.max(...values) : 0
  const latest = values.length ? values[values.length - 1] : 0

  // Get status based on latest reading
  const getStatus = (value: number) => {
    if (value < 70) return { label: "Low", color: "text-yellow-500" }
    if (value > 180) return { label: "High", color: "text-red-500" }
    return { label: "Normal", color: "text-green-500" }
  }

  const status = getStatus(latest)

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle>Glucose Overview</CardTitle>
        <CardDescription>Monitor your glucose levels over time</CardDescription>
        <Tabs defaultValue="day" className="w-full" onValueChange={(value) => setTimeRange(value as any)}>
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="day">Day</TabsTrigger>
            <TabsTrigger value="week">Week</TabsTrigger>
            <TabsTrigger value="month">Month</TabsTrigger>
          </TabsList>
        </Tabs>
      </CardHeader>
      <CardContent>
        {loading ? (
          <div className="flex h-[400px] items-center justify-center">
            <div className="flex flex-col items-center gap-2">
              <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent"></div>
              <p className="text-sm text-muted-foreground">Loading data...</p>
            </div>
          </div>
        ) : readings.length > 0 ? (
          <>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              <div className="bg-muted/50 p-3 rounded-lg">
                <p className="text-sm text-muted-foreground">Latest</p>
                <p className="text-2xl font-bold">{latest.toFixed(1)}</p>
                <p className={`text-xs ${status.color}`}>{status.label}</p>
              </div>
              <div className="bg-muted/50 p-3 rounded-lg">
                <p className="text-sm text-muted-foreground">Average</p>
                <p className="text-2xl font-bold">{average.toFixed(1)}</p>
                <p className="text-xs text-muted-foreground">mg/dL</p>
              </div>
              <div className="bg-muted/50 p-3 rounded-lg">
                <p className="text-sm text-muted-foreground">Lowest</p>
                <p className="text-2xl font-bold">{min.toFixed(1)}</p>
                <p className="text-xs text-muted-foreground">mg/dL</p>
              </div>
              <div className="bg-muted/50 p-3 rounded-lg">
                <p className="text-sm text-muted-foreground">Highest</p>
                <p className="text-2xl font-bold">{max.toFixed(1)}</p>
                <p className="text-xs text-muted-foreground">mg/dL</p>
              </div>
            </div>

            <div className="h-[300px]">
              <ChartContainer
                config={{
                  glucose: {
                    label: "Glucose Level (mg/dL)",
                    color: "hsl(var(--chart-1))",
                  },
                }}
                className="h-full w-full"
              >
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 20 }}>
                    <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                    <XAxis dataKey={timeRange === "day" ? "time" : "date"} tick={{ fontSize: 12 }} tickMargin={10} />
                    <YAxis domain={["dataMin - 10", "dataMax + 10"]} tick={{ fontSize: 12 }} tickMargin={10} />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Line
                      type="monotone"
                      dataKey="glucose"
                      stroke="var(--color-glucose)"
                      strokeWidth={2}
                      dot={{ r: 3 }}
                      activeDot={{ r: 5 }}
                    />
                    <ReferenceLine y={70} stroke="hsl(var(--warning))" strokeDasharray="3 3" strokeWidth={1} />
                    <ReferenceLine y={180} stroke="hsl(var(--warning))" strokeDasharray="3 3" strokeWidth={1} />
                  </LineChart>
                </ResponsiveContainer>
              </ChartContainer>
            </div>
          </>
        ) : (
          <div className="flex flex-col h-[400px] items-center justify-center text-center">
            <Activity className="h-12 w-12 text-muted-foreground mb-4" />
            <h3 className="text-lg font-medium mb-2">No readings available</h3>
            <p className="text-muted-foreground max-w-md mb-6">
              Take your first glucose reading to see your trends and statistics here.
            </p>
            <Link href="/monitor">
              <Button>Take a Reading</Button>
            </Link>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

