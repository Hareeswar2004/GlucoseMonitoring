"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useAuth } from "@/lib/auth"
import { getReadings } from "@/lib/database"
import type { GlucoseReading } from "@/lib/types"
import { formatDate, formatTime } from "@/lib/utils"

export function RecentReadings() {
  const [readings, setReadings] = useState<GlucoseReading[]>([])
  const { user } = useAuth()

  useEffect(() => {
    if (user) {
      getReadings(user.uid, "day", 10)
        .then((data) => {
          setReadings(data)
        })
        .catch((error) => {
          console.error("Error fetching readings:", error)
        })
    }
  }, [user])

  // Get status based on reading
  const getStatus = (value: number) => {
    if (value < 70) return { label: "Low", color: "text-yellow-500" }
    if (value > 180) return { label: "High", color: "text-red-500" }
    return { label: "Normal", color: "text-green-500" }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Readings</CardTitle>
        <CardDescription>Your most recent glucose measurements</CardDescription>
      </CardHeader>
      <CardContent>
        {readings.length > 0 ? (
          <div className="space-y-4">
            {readings.map((reading) => {
              const status = getStatus(reading.value)
              return (
                <div key={reading.id} className="flex items-center justify-between border-b pb-4">
                  <div>
                    <p className="font-medium">{reading.value.toFixed(1)} mg/dL</p>
                    <p className={`text-sm ${status.color}`}>{status.label}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm">{formatTime(reading.timestamp)}</p>
                    <p className="text-xs text-muted-foreground">{formatDate(reading.timestamp)}</p>
                  </div>
                </div>
              )
            })}
          </div>
        ) : (
          <div className="flex h-40 items-center justify-center">
            <p className="text-muted-foreground">No readings available yet.</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

