"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { AlertTriangle, AlertCircle, Info, Bell } from "lucide-react"

interface AlertData {
  id: string
  alert_type: string
  severity: string
  message: string
  aqi_value: number
  timestamp: string
  monitoring_stations: {
    name: string
    city: string
  }
}

interface ActiveAlertsProps {
  alerts: AlertData[]
}

export function ActiveAlerts({ alerts }: ActiveAlertsProps) {
  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case "Critical":
        return <AlertTriangle className="h-5 w-5 text-hazardous" />
      case "High":
        return <AlertCircle className="h-5 w-5 text-unhealthy" />
      default:
        return <Info className="h-5 w-5 text-secondary" />
    }
  }

  const getSeverityBg = (severity: string) => {
    switch (severity) {
      case "Critical":
        return "bg-hazardous/5 border-hazardous/20"
      case "High":
        return "bg-unhealthy/5 border-unhealthy/20"
      default:
        return "bg-secondary/5 border-secondary/20"
    }
  }

  const getSeverityBadge = (severity: string) => {
    switch (severity) {
      case "Critical":
        return "bg-hazardous text-white"
      case "High":
        return "bg-unhealthy text-white"
      default:
        return "bg-secondary text-white"
    }
  }

  return (
    <Card className="sticky top-20 border-border shadow-sm">
      <CardHeader>
        <div className="flex items-center gap-2">
          <Bell className="h-5 w-5 text-accent" />
          <div>
            <CardTitle className="text-primary">Active Alerts</CardTitle>
            <CardDescription>Current pollution warnings</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {alerts.length === 0 ? (
            <div className="rounded-lg border border-border bg-muted/30 p-6 text-center">
              <CheckCircle className="mx-auto h-8 w-8 text-accent mb-2" />
              <p className="text-sm font-medium text-primary">No Active Alerts</p>
              <p className="text-xs text-muted-foreground mt-1">All stations within safe levels</p>
            </div>
          ) : (
            alerts.map((alert) => (
              <div key={alert.id} className={`rounded-lg border p-4 transition-all ${getSeverityBg(alert.severity)}`}>
                <div className="flex items-start gap-3">
                  {getSeverityIcon(alert.severity)}
                  <div className="flex-1 min-w-0">
                    <div className="mb-1 flex items-start justify-between gap-2">
                      <h4 className="font-semibold text-primary text-sm">{alert.monitoring_stations.name}</h4>
                      <Badge className={`flex-shrink-0 text-xs ${getSeverityBadge(alert.severity)}`}>
                        {alert.severity}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed">{alert.message}</p>
                    <div className="mt-2 flex items-center justify-between text-xs text-muted-foreground">
                      <span>AQI: {alert.aqi_value}</span>
                      <span>{alert.monitoring_stations.city}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  )
}

function CheckCircle(props: any) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
      <polyline points="22 4 12 14.01 9 11.01" />
    </svg>
  )
}
