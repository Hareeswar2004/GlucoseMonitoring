"use client"

import { Line, LineChart, XAxis, YAxis, CartesianGrid, ResponsiveContainer, ReferenceLine } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import type { GlucoseReading } from "@/lib/types"

interface GlucoseChartProps {
  readings: GlucoseReading[]
}

export default function GlucoseChart({ readings }: GlucoseChartProps) {
  // Format data for the chart
  const chartData = readings.map((reading) => ({
    time: reading.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    glucose: reading.value,
    timestamp: reading.timestamp.getTime(),
  }))

  // Sort by timestamp to ensure chronological order
  chartData.sort((a, b) => a.timestamp - b.timestamp)

  // Calculate min and max for better visualization
  const values = readings.map((r) => r.value)
  const min = Math.max(60, Math.floor(Math.min(...(values.length ? values : [80])) - 10))
  const max = Math.min(250, Math.ceil(Math.max(...(values.length ? values : [120])) + 10))

  return (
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
          <XAxis dataKey="time" tick={{ fontSize: 12 }} tickMargin={10} />
          <YAxis
            domain={[min, max]}
            tick={{ fontSize: 12 }}
            tickMargin={10}
            label={{
              value: "mg/dL",
              angle: -90,
              position: "insideLeft",
              style: { textAnchor: "middle", fontSize: 12 },
            }}
          />
          <ChartTooltip content={<ChartTooltipContent />} />
          <Line
            type="monotone"
            dataKey="glucose"
            stroke="var(--color-glucose)"
            strokeWidth={2}
            dot={{ r: 4 }}
            activeDot={{ r: 6 }}
          />

          {/* Reference lines for normal glucose range */}
          <ReferenceLine y={70} stroke="hsl(var(--warning))" strokeDasharray="3 3" strokeWidth={1} />
          <ReferenceLine y={180} stroke="hsl(var(--warning))" strokeDasharray="3 3" strokeWidth={1} />

          {/* Add labels for the reference lines */}
          <text x={5} y={70} dy={-5} fontSize={10} fill="hsl(var(--warning))">
            Low (70 mg/dL)
          </text>
          <text x={5} y={180} dy={-5} fontSize={10} fill="hsl(var(--warning))">
            High (180 mg/dL)
          </text>
        </LineChart>
      </ResponsiveContainer>
    </ChartContainer>
  )
}

