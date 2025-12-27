"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { getAQICategory } from "@/lib/aqi-utils"
import { useState } from "react"

interface PollutionHeatmapProps {
  stations: any[]
  readings: Record<string, any>
  cities: string[]
}

export function PollutionHeatmap({ stations, readings, cities }: PollutionHeatmapProps) {
  const [selectedCity, setSelectedCity] = useState(cities[0])

  const cityStations = stations.filter((s) => s.city === selectedCity)

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Pollution Heatmap</CardTitle>
            <CardDescription>Visual representation of pollution hotspots across the city</CardDescription>
          </div>
          <Select value={selectedCity} onValueChange={setSelectedCity}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Select city" />
            </SelectTrigger>
            <SelectContent>
              {cities.map((city) => (
                <SelectItem key={city} value={city}>
                  {city}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {cityStations.map((station) => {
            const reading = readings[station.id]
            if (!reading) return null

            const category = getAQICategory(reading.aqi)

            return (
              <div
                key={station.id}
                className={`rounded-lg border-2 p-4 transition-all hover:scale-105 ${category.color} bg-opacity-20`}
                style={{ borderColor: category.color.includes("emerald") ? "#10b981" : "#ef4444" }}
              >
                <div className="mb-2">
                  <h3 className="font-semibold text-slate-900">{station.name}</h3>
                  <p className="text-sm text-slate-600">{station.location}</p>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-3xl font-bold text-slate-900">{reading.aqi}</div>
                    <Badge className={category.color}>{category.name}</Badge>
                  </div>
                  <div className="text-right text-sm text-slate-600">
                    <p>PM2.5: {reading.pm25?.toFixed(1)}</p>
                    <p>PM10: {reading.pm10?.toFixed(1)}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Legend */}
        <div className="mt-6 border-t pt-4">
          <p className="mb-2 text-sm font-medium text-slate-700">AQI Categories:</p>
          <div className="flex flex-wrap gap-2">
            <Badge className="bg-emerald-500">Good (0-50)</Badge>
            <Badge className="bg-yellow-500">Moderate (51-100)</Badge>
            <Badge className="bg-orange-500">Unhealthy (101-200)</Badge>
            <Badge className="bg-red-500">Very Unhealthy (201-300)</Badge>
            <Badge className="bg-purple-600">Hazardous (301+)</Badge>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
