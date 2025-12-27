"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, TrendingDown, AlertTriangle } from "lucide-react"
import { getAQICategory } from "@/lib/aqi-utils"

interface PredictionCardsProps {
  predictions: any[]
  currentReadings: Record<string, any>
}

export function PredictionCards({ predictions, currentReadings }: PredictionCardsProps) {
  // Get predictions for 6, 12, 24, 48 hours from now
  const now = new Date()
  const timeframes = [
    { label: "6 Hours", hours: 6 },
    { label: "12 Hours", hours: 12 },
    { label: "24 Hours", hours: 24 },
    { label: "48 Hours", hours: 48 },
  ]

  const getPredictionForTimeframe = (hours: number) => {
    const targetTime = new Date(now.getTime() + hours * 60 * 60 * 1000)
    const matchingPredictions = predictions.filter((pred) => {
      const predTime = new Date(pred.prediction_time)
      return Math.abs(predTime.getTime() - targetTime.getTime()) < 60 * 60 * 1000 // Within 1 hour
    })

    if (matchingPredictions.length === 0) return null

    const avgAqi = Math.round(
      matchingPredictions.reduce((sum, p) => sum + p.predicted_aqi, 0) / matchingPredictions.length,
    )
    return avgAqi
  }

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
      {timeframes.map((timeframe) => {
        const predictedAqi = getPredictionForTimeframe(timeframe.hours)
        if (!predictedAqi) return null

        const category = getAQICategory(predictedAqi)
        const currentAvg =
          Object.values(currentReadings).reduce((sum: number, r: any) => sum + r.aqi, 0) /
          Object.values(currentReadings).length
        const trend = predictedAqi > currentAvg ? "up" : "down"
        const changePercent = Math.abs(Math.round(((predictedAqi - currentAvg) / currentAvg) * 100))

        return (
          <Card key={timeframe.label} className="transition-shadow hover:shadow-lg">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium text-slate-600">{timeframe.label}</CardTitle>
                {predictedAqi > 150 && <AlertTriangle className="h-4 w-4 text-orange-600" />}
              </div>
            </CardHeader>
            <CardContent>
              <div className="mb-2">
                <div className="text-4xl font-bold text-slate-900">{predictedAqi}</div>
                <Badge className={`mt-2 ${category.color}`}>{category.name}</Badge>
              </div>
              <div className="flex items-center gap-1 text-sm">
                {trend === "up" ? (
                  <TrendingUp className="h-4 w-4 text-red-600" />
                ) : (
                  <TrendingDown className="h-4 w-4 text-emerald-600" />
                )}
                <span className={trend === "up" ? "text-red-600" : "text-emerald-600"}>
                  {changePercent}% {trend === "up" ? "increase" : "decrease"}
                </span>
              </div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
