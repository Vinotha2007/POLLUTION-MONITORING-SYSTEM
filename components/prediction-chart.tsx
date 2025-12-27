"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from "recharts"
import { getAQICategory } from "@/lib/aqi-utils"

interface Station {
  id: string
  name: string
  city: string
  location: string
}

interface Prediction {
  prediction_time: string
  predicted_aqi: number
  predicted_category: string
  confidence_score: number
}

interface PredictionChartProps {
  station: Station
  predictions: Prediction[]
  currentReading: any
}

export function PredictionChart({ station, predictions, currentReading }: PredictionChartProps) {
  const chartData = predictions.slice(0, 48).map((pred) => ({
    time: new Date(pred.prediction_time).toLocaleString("en-US", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
    }),
    aqi: pred.predicted_aqi,
    confidence: pred.confidence_score,
  }))

  if (currentReading) {
    chartData.unshift({
      time: "Now",
      aqi: currentReading.aqi,
      confidence: 100,
    })
  }

  const maxAqi = Math.max(...predictions.map((p) => p.predicted_aqi))
  const avgAqi = Math.round(predictions.slice(0, 24).reduce((sum, p) => sum + p.predicted_aqi, 0) / 24)
  const category = getAQICategory(avgAqi)

  return (
    <Card className="border-border shadow-sm">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="text-primary">{station.name}</CardTitle>
            <CardDescription className="text-xs sm:text-sm">
              {station.location} • {station.city}
            </CardDescription>
          </div>
          <div className="text-right flex-shrink-0">
            <div className="text-3xl font-bold text-primary">{avgAqi}</div>
            <Badge className={`${category.color} mt-1`}>24h Avg</Badge>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={chartData} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="time" tick={{ fontSize: 11 }} interval="preserveStartEnd" stroke="#6b7280" />
            <YAxis domain={[0, Math.max(maxAqi + 20, 300)]} tick={{ fontSize: 11 }} stroke="#6b7280" />
            <Tooltip
              content={({ active, payload }) => {
                if (active && payload?.[0]) {
                  const aqi = payload[0].value as number
                  const category = getAQICategory(aqi)
                  return (
                    <div className="rounded-lg border border-border bg-white p-3 shadow-lg">
                      <p className="text-xs font-medium text-muted-foreground">{payload[0].payload.time}</p>
                      <p className="text-lg font-bold text-primary mt-1">AQI: {aqi}</p>
                      <p className={`text-xs font-medium mt-1 ${category.textColor}`}>{category.name}</p>
                    </div>
                  )
                }
                return null
              }}
            />
            <ReferenceLine y={50} stroke="#10b981" strokeDasharray="3 3" label={{ value: "Good", fontSize: 11 }} />
            <ReferenceLine y={100} stroke="#f59e0b" strokeDasharray="3 3" label={{ value: "Moderate", fontSize: 11 }} />
            <ReferenceLine
              y={200}
              stroke="#ef4444"
              strokeDasharray="3 3"
              label={{ value: "Unhealthy", fontSize: 11 }}
            />
            <Line
              type="monotone"
              dataKey="aqi"
              stroke="url(#colorGradient)"
              strokeWidth={3}
              dot={{ fill: "#0f172a", r: 4 }}
              activeDot={{ r: 6 }}
            />
            <defs>
              <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#42b5e8" stopOpacity={0.8} />
                <stop offset="95%" stopColor="#06b6d4" stopOpacity={0.2} />
              </linearGradient>
            </defs>
          </LineChart>
        </ResponsiveContainer>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 border-t border-border pt-6">
          <div className="text-center">
            <p className="text-xs font-medium text-muted-foreground">Peak AQI</p>
            <p className="text-2xl font-bold text-primary mt-2">{maxAqi}</p>
          </div>
          <div className="text-center">
            <p className="text-xs font-medium text-muted-foreground">24h Average</p>
            <p className="text-2xl font-bold text-primary mt-2">{avgAqi}</p>
          </div>
          <div className="text-center">
            <p className="text-xs font-medium text-muted-foreground">Trend</p>
            <p className="text-2xl font-bold text-primary mt-2">
              {predictions[24]?.predicted_aqi > currentReading?.aqi ? "Rising" : "Falling"}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
