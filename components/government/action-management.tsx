"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { AlertTriangle, CheckCircle2, Send, Eye } from "lucide-react"

interface ActionManagementProps {
  alerts: any[]
  predictions: any[]
}

export function ActionManagement({ alerts, predictions }: ActionManagementProps) {
  const next24h = predictions.slice(0, Math.ceil((24 * predictions.length) / 48))
  const predictedSpikes = next24h.filter((p) => p.predicted_aqi >= 200)

  const getGRAPStage = (aqi: number) => {
    if (aqi >= 400)
      return {
        stage: "Stage IV - Severe",
        color: "bg-hazardous",
        badgeColor: "bg-hazardous text-white",
        actions: [
          "Ban on non-essential construction",
          "Close schools and colleges",
          "Work from home mandatory",
          "Industrial shutdown orders",
        ],
      }
    if (aqi >= 300)
      return {
        stage: "Stage III - Severe+",
        color: "bg-orange-600",
        badgeColor: "bg-orange-600 text-white",
        actions: [
          "Ban on non-essential construction",
          "Restrict private vehicles (odd-even)",
          "Close schools if AQI worsens",
          "Increase street sweeping",
        ],
      }
    if (aqi >= 200)
      return {
        stage: "Stage II - Very Poor",
        color: "bg-orange-500",
        badgeColor: "bg-orange-500 text-white",
        actions: [
          "Increase vehicle parking fees",
          "Enhance public transport frequency",
          "Mechanized sweeping and water sprinkling",
          "Stop construction activities",
        ],
      }
    if (aqi >= 150)
      return {
        stage: "Stage I - Poor",
        color: "bg-yellow-500",
        badgeColor: "bg-yellow-500 text-white",
        actions: [
          "Stop garbage burning",
          "Increase public bus/metro frequency",
          "Water sprinkling on roads",
          "Monitor dust sources",
        ],
      }
    return null
  }

  const maxAlertAqi = alerts.length ? Math.max(...alerts.map((a) => a.aqi_value)) : 0
  const grapRecommendation = getGRAPStage(maxAlertAqi)

  return (
    <div className="space-y-6">
      {grapRecommendation && (
        <Card className="border-border shadow-sm overflow-hidden">
          <div className={`h-2 ${grapRecommendation.color}`}></div>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-primary">GRAP (Graded Response Action Plan)</CardTitle>
                <CardDescription>Recommended actions based on current and predicted pollution levels</CardDescription>
              </div>
              <AlertTriangle className="h-8 w-8 text-destructive/60" />
            </div>
          </CardHeader>
          <CardContent>
            <Alert className={`${grapRecommendation.color}/10 border-${grapRecommendation.color}/20`}>
              <AlertTriangle className={`h-5 w-5 text-${grapRecommendation.color}`} />
              <AlertTitle>
                <Badge className={grapRecommendation.badgeColor}>{grapRecommendation.stage}</Badge>
              </AlertTitle>
              <AlertDescription className="mt-4 space-y-3">
                <p className="font-semibold text-primary">Immediate Actions Required:</p>
                <ul className="space-y-2">
                  {grapRecommendation.actions.map((action, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 text-accent flex-shrink-0" />
                      <span className="text-sm text-muted-foreground">{action}</span>
                    </li>
                  ))}
                </ul>
              </AlertDescription>
            </Alert>
          </CardContent>
        </Card>
      )}

      {/* Predicted Spikes */}
      <Card className="border-border shadow-sm">
        <CardHeader>
          <CardTitle className="text-primary">Predicted Pollution Spikes</CardTitle>
          <CardDescription>Locations expected to exceed unhealthy levels in next 24 hours</CardDescription>
        </CardHeader>
        <CardContent>
          {predictedSpikes.length === 0 ? (
            <div className="text-center py-12 rounded-lg bg-muted/30">
              <CheckCircle2 className="mx-auto h-12 w-12 text-accent mb-3" />
              <p className="font-medium text-primary">No Significant Spikes Predicted</p>
              <p className="text-xs text-muted-foreground mt-2">
                Air quality expected to remain stable in next 24 hours
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {predictedSpikes.slice(0, 5).map((spike, idx) => (
                <div
                  key={idx}
                  className="rounded-lg border border-destructive/20 bg-destructive/5 p-4 hover:shadow-md transition-all"
                >
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold text-primary">{spike.monitoring_stations?.city}</p>
                      <p className="text-xs text-muted-foreground">
                        {new Date(spike.prediction_time).toLocaleString("en-US", {
                          month: "short",
                          day: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </p>
                    </div>
                    <Badge className="bg-destructive text-white flex-shrink-0">AQI {spike.predicted_aqi}</Badge>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" className="bg-accent text-white hover:bg-accent/90">
                      <Send className="h-3.5 w-3.5 mr-1.5" />
                      Deploy Action
                    </Button>
                    <Button size="sm" variant="outline" className="bg-transparent">
                      <Eye className="h-3.5 w-3.5 mr-1.5" />
                      Details
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      <Card className="border-border shadow-sm">
        <CardHeader>
          <CardTitle className="text-primary">Active Alert Management</CardTitle>
          <CardDescription>Monitor, resolve, and broadcast current pollution alerts</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {alerts.length === 0 ? (
              <div className="text-center py-12 rounded-lg bg-muted/30">
                <CheckCircle2 className="mx-auto h-12 w-12 text-accent mb-3" />
                <p className="font-medium text-primary">No Active Alerts</p>
                <p className="text-xs text-muted-foreground mt-2">All monitoring stations within safe levels</p>
              </div>
            ) : (
              alerts.map((alert) => (
                <div
                  key={alert.id}
                  className="rounded-lg border border-border p-4 hover:shadow-md transition-all hover:border-accent/50"
                >
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold text-primary">{alert.monitoring_stations?.name}</p>
                      <p className="text-xs text-muted-foreground">{alert.monitoring_stations?.city}</p>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <Badge
                        className={`${alert.severity === "Critical" ? "bg-destructive text-white" : "bg-destructive/20 text-destructive"}`}
                      >
                        {alert.severity}
                      </Badge>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground mb-4">{alert.message}</p>
                  <div className="flex flex-wrap gap-2">
                    <Button size="sm" className="bg-accent text-white hover:bg-accent/90">
                      <Send className="h-3.5 w-3.5 mr-1.5" />
                      Broadcast Alert
                    </Button>
                    <Button size="sm" variant="outline" className="bg-transparent">
                      Mark Resolved
                    </Button>
                    <Button size="sm" variant="outline" className="bg-transparent">
                      View Details
                    </Button>
                  </div>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
