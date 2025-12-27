"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { CheckCircle2, AlertTriangle, XCircle, Heart, Wind, Activity } from "lucide-react"

interface HealthRecommendationsProps {
  predictions: any[]
}

export function HealthRecommendations({ predictions }: HealthRecommendationsProps) {
  // Get next 24 hours predictions
  const next24Hours = predictions.slice(0, 24)

  const avgAqi =
    next24Hours.length > 0
      ? Math.round(next24Hours.reduce((sum, p) => sum + p.predicted_aqi, 0) / next24Hours.length)
      : 0

  const bestTimeSlot =
    next24Hours.length > 0
      ? next24Hours.reduce((best, current) => (current.predicted_aqi < best.predicted_aqi ? current : best))
      : null

  const getActivityRecommendation = () => {
    if (avgAqi <= 50)
      return {
        icon: <CheckCircle2 className="h-5 w-5 text-emerald-600" />,
        title: "Excellent for Outdoor Activities",
        description: "Air quality is perfect for all outdoor activities including sports and exercise.",
        variant: "default" as const,
        activities: [
          { name: "Running/Jogging", safe: true },
          { name: "Cycling", safe: true },
          { name: "Outdoor Sports", safe: true },
          { name: "Children's Play", safe: true },
        ],
      }
    if (avgAqi <= 100)
      return {
        icon: <CheckCircle2 className="h-5 w-5 text-yellow-600" />,
        title: "Generally Safe for Outdoor Activities",
        description: "Air quality is acceptable. Sensitive individuals should limit prolonged outdoor exertion.",
        variant: "default" as const,
        activities: [
          { name: "Running/Jogging", safe: true },
          { name: "Cycling", safe: true },
          { name: "Outdoor Sports", safe: true },
          { name: "Intensive Exercise", safe: false },
        ],
      }
    if (avgAqi <= 200)
      return {
        icon: <AlertTriangle className="h-5 w-5 text-orange-600" />,
        title: "Limit Outdoor Activities",
        description:
          "Active children and adults, and people with respiratory conditions should limit prolonged outdoor exertion.",
        variant: "default" as const,
        activities: [
          { name: "Running/Jogging", safe: false },
          { name: "Light Walking", safe: true },
          { name: "Outdoor Sports", safe: false },
          { name: "Children's Play", safe: false },
        ],
      }
    return {
      icon: <XCircle className="h-5 w-5 text-red-600" />,
      title: "Avoid Outdoor Activities",
      description: "Air quality is unhealthy. Everyone should avoid prolonged outdoor exertion.",
      variant: "destructive" as const,
      activities: [
        { name: "Running/Jogging", safe: false },
        { name: "Cycling", safe: false },
        { name: "Outdoor Sports", safe: false },
        { name: "Children's Play", safe: false },
      ],
    }
  }

  const recommendation = getActivityRecommendation()

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="h-5 w-5" />
            Activity Recommendations
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Alert variant={recommendation.variant} className="mb-4">
            <div className="flex items-start gap-3">
              {recommendation.icon}
              <div className="flex-1">
                <AlertTitle>{recommendation.title}</AlertTitle>
                <AlertDescription className="mt-2">{recommendation.description}</AlertDescription>
              </div>
            </div>
          </Alert>

          <div className="space-y-2">
            <p className="text-sm font-medium text-slate-700">Activity Safety Guide:</p>
            {recommendation.activities.map((activity) => (
              <div key={activity.name} className="flex items-center justify-between rounded-lg border p-3">
                <span className="text-sm text-slate-700">{activity.name}</span>
                {activity.safe ? (
                  <Badge variant="outline" className="bg-emerald-50 text-emerald-700">
                    Safe
                  </Badge>
                ) : (
                  <Badge variant="outline" className="bg-red-50 text-red-700">
                    Not Recommended
                  </Badge>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Wind className="h-5 w-5" />
            Best Time for Outdoor Activities
          </CardTitle>
        </CardHeader>
        <CardContent>
          {bestTimeSlot ? (
            <>
              <div className="mb-4 rounded-lg bg-blue-50 p-4">
                <p className="mb-2 text-sm text-slate-600">Optimal Time Window</p>
                <p className="text-2xl font-bold text-blue-900">
                  {new Date(bestTimeSlot.prediction_time).toLocaleString("en-US", {
                    month: "short",
                    day: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </p>
                <div className="mt-2 flex items-center gap-2">
                  <Badge className="bg-emerald-500">AQI: {bestTimeSlot.predicted_aqi}</Badge>
                  <Badge variant="outline">{bestTimeSlot.predicted_category}</Badge>
                </div>
              </div>

              <div className="space-y-3 rounded-lg border bg-white p-4">
                <div className="flex items-start gap-3">
                  <Heart className="mt-0.5 h-5 w-5 text-red-600" />
                  <div>
                    <p className="font-medium text-slate-900">For Sensitive Groups</p>
                    <p className="text-sm text-slate-600">
                      {avgAqi > 100
                        ? "Consider wearing N95 masks outdoors and staying in air-conditioned environments."
                        : "Safe to go outside without special precautions."}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-4 space-y-2">
                <p className="text-sm font-medium text-slate-700">Health Tips:</p>
                <ul className="space-y-1 text-sm text-slate-600">
                  <li>• Stay hydrated and take frequent breaks</li>
                  <li>• Monitor your symptoms and adjust activities accordingly</li>
                  <li>• Keep windows closed during high pollution periods</li>
                  <li>• Use air purifiers indoors if available</li>
                </ul>
              </div>
            </>
          ) : (
            <div className="text-center py-8">
              <p className="text-slate-600">No prediction data available yet.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
