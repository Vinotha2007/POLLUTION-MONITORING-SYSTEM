"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts"

interface TrendAnalyticsProps {
  historicalData: any[]
  stations: any[]
}

export function TrendAnalytics({ historicalData, stations }: TrendAnalyticsProps) {
  // Group data by day and calculate daily averages
  const dailyAverages = historicalData.reduce(
    (acc, reading) => {
      const date = new Date(reading.timestamp).toLocaleDateString()
      if (!acc[date]) {
        acc[date] = { sum: 0, count: 0 }
      }
      acc[date].sum += reading.aqi
      acc[date].count += 1
      return acc
    },
    {} as Record<string, { sum: number; count: number }>,
  )

  const chartData = Object.entries(dailyAverages).map(([date, data]) => ({
    date,
    avgAqi: Math.round(data.sum / data.count),
  }))

  // Calculate city-wise weekly averages
  const cities = Array.from(new Set(stations.map((s) => s.city)))
  const cityAverages = cities.map((city) => {
    const cityStationIds = stations.filter((s) => s.city === city).map((s) => s.id)
    const cityReadings = historicalData.filter((r) => cityStationIds.includes(r.station_id))
    const avgAqi = cityReadings.length
      ? Math.round(cityReadings.reduce((sum, r) => sum + r.aqi, 0) / cityReadings.length)
      : 0
    return { city, avgAqi }
  })

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>7-Day AQI Trend</CardTitle>
          <CardDescription>Average air quality index over the past week</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={400}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" tick={{ fontSize: 12 }} />
              <YAxis domain={[0, 300]} />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="avgAqi" name="Average AQI" stroke="#3b82f6" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>City-wise Weekly Performance</CardTitle>
          <CardDescription>Average AQI comparison across monitored cities</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {cityAverages
              .sort((a, b) => b.avgAqi - a.avgAqi)
              .map((city) => (
                <div key={city.city} className="flex items-center gap-4">
                  <div className="w-32 text-sm font-medium text-slate-900">{city.city}</div>
                  <div className="flex-1">
                    <div className="h-8 rounded-lg bg-slate-200">
                      <div
                        className="h-8 rounded-lg bg-gradient-to-r from-blue-500 to-blue-600 transition-all"
                        style={{ width: `${(city.avgAqi / 300) * 100}%` }}
                      />
                    </div>
                  </div>
                  <div className="w-16 text-right text-lg font-bold text-slate-900">{city.avgAqi}</div>
                </div>
              ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
