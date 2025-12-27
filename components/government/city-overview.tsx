"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { getAQICategory } from "@/lib/aqi-utils"
import { TrendingUp, AlertTriangle, MapPin, Activity } from "lucide-react"

interface CityOverviewProps {
  stations: any[]
  readings: Record<string, any>
  predictions: any[]
  alerts: any[]
}

export function CityOverview({ stations, readings, predictions, alerts }: CityOverviewProps) {
  const cities = Array.from(new Set(stations.map((s) => s.city)))

  const getCityStats = (city: string) => {
    const cityStations = stations.filter((s) => s.city === city)
    const cityReadings = cityStations.map((s) => readings[s.id]).filter(Boolean)

    if (cityReadings.length === 0) return null

    const avgAqi = Math.round(cityReadings.reduce((sum, r) => sum + r.aqi, 0) / cityReadings.length)
    const maxAqi = Math.max(...cityReadings.map((r) => r.aqi))
    const minAqi = Math.min(...cityReadings.map((r) => r.aqi))

    // Get 24h prediction
    const cityPredictions = predictions.filter((p) => p.monitoring_stations?.city === city)
    const next24h = cityPredictions.slice(0, 24)
    const predictedAvg = next24h.length
      ? Math.round(next24h.reduce((sum, p) => sum + p.predicted_aqi, 0) / next24h.length)
      : null

    const cityAlerts = alerts.filter((a) => a.monitoring_stations?.city === city)

    return {
      avgAqi,
      maxAqi,
      minAqi,
      predictedAvg,
      alertCount: cityAlerts.length,
      stationCount: cityStations.length,
      category: getAQICategory(avgAqi),
    }
  }

  // Calculate overall statistics
  const totalAlerts = alerts.length
  const allReadings = Object.values(readings)
  const overallAvg = allReadings.length
    ? Math.round(allReadings.reduce((sum, r) => sum + r.aqi, 0) / allReadings.length)
    : 0
  const criticalStations = allReadings.filter((r) => r.aqi >= 300).length

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid gap-6 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-3">
            <CardDescription>Total Stations</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <MapPin className="h-5 w-5 text-blue-600" />
              <span className="text-3xl font-bold text-slate-900">{stations.length}</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardDescription>Average AQI</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <Activity className="h-5 w-5 text-emerald-600" />
              <span className="text-3xl font-bold text-slate-900">{overallAvg}</span>
            </div>
            <Badge className={`mt-2 ${getAQICategory(overallAvg).color}`}>{getAQICategory(overallAvg).name}</Badge>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardDescription>Active Alerts</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-orange-600" />
              <span className="text-3xl font-bold text-slate-900">{totalAlerts}</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardDescription>Critical Stations</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-red-600" />
              <span className="text-3xl font-bold text-slate-900">{criticalStations}</span>
            </div>
            <p className="mt-2 text-sm text-slate-600">AQI &gt; 300</p>
          </CardContent>
        </Card>
      </div>

      {/* City-wise Analysis */}
      <Card>
        <CardHeader>
          <CardTitle>City-wise Air Quality Analysis</CardTitle>
          <CardDescription>Current status and 24-hour predictions for all monitored cities</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {cities.map((city) => {
              const stats = getCityStats(city)
              if (!stats) return null

              return (
                <div key={city} className="rounded-lg border bg-white p-4 transition-shadow hover:shadow-md">
                  <div className="mb-3 flex items-center justify-between">
                    <div>
                      <h3 className="text-xl font-bold text-slate-900">{city}</h3>
                      <p className="text-sm text-slate-600">{stats.stationCount} monitoring stations</p>
                    </div>
                    <div className="text-right">
                      <div className="text-3xl font-bold text-slate-900">{stats.avgAqi}</div>
                      <Badge className={stats.category.color}>{stats.category.name}</Badge>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 border-t pt-3 md:grid-cols-4">
                    <div>
                      <p className="text-xs text-slate-500">Min AQI</p>
                      <p className="text-lg font-semibold text-emerald-700">{stats.minAqi}</p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500">Max AQI</p>
                      <p className="text-lg font-semibold text-red-700">{stats.maxAqi}</p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500">24h Prediction</p>
                      <p className="text-lg font-semibold text-blue-700">
                        {stats.predictedAvg ? stats.predictedAvg : "N/A"}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500">Active Alerts</p>
                      <p className="text-lg font-semibold text-orange-700">{stats.alertCount}</p>
                    </div>
                  </div>

                  {stats.predictedAvg && stats.predictedAvg > stats.avgAqi + 20 && (
                    <div className="mt-3 rounded-lg bg-orange-50 p-3">
                      <p className="text-sm font-medium text-orange-900">
                        <AlertTriangle className="mr-1 inline h-4 w-4" />
                        Warning: AQI expected to increase by {stats.predictedAvg - stats.avgAqi} points in next 24 hours
                      </p>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
