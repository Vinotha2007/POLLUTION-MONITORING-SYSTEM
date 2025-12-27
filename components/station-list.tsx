"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { getAQICategory, formatPollutantValue } from "@/lib/aqi-utils"
import { MapPin, Wind, Droplets, Thermometer } from "lucide-react"

interface Station {
  id: string
  name: string
  location: string
  city: string
}

interface StationListProps {
  stations: Station[]
  readings: Record<string, any>
}

export function StationList({ stations, readings }: StationListProps) {
  return (
    <Card className="border-border shadow-sm">
      <CardHeader>
        <CardTitle className="text-primary">All Monitoring Stations</CardTitle>
        <CardDescription>Detailed readings from each location</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {stations.map((station) => {
            const reading = readings[station.id]
            if (!reading) return null

            const category = getAQICategory(reading.aqi)

            return (
              <div
                key={station.id}
                className="rounded-lg border border-border bg-white p-4 transition-all hover:shadow-md hover:border-accent/50"
              >
                <div className="mb-3 flex items-start justify-between">
                  <div className="flex items-start gap-3 flex-1">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-full flex-shrink-0 ${category.color}`}
                    >
                      <MapPin className="h-5 w-5 text-white" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="font-semibold text-primary">{station.name}</h3>
                      <p className="text-xs text-muted-foreground">
                        {station.location} • {station.city}
                      </p>
                    </div>
                  </div>
                  <div className="text-right ml-2 flex-shrink-0">
                    <div className="text-2xl font-bold text-primary">{reading.aqi}</div>
                    <Badge className={`${category.color} text-xs`}>{category.name}</Badge>
                  </div>
                </div>

                {/* Pollutant Details */}
                <div className="grid grid-cols-2 gap-2 border-t border-border pt-3 md:grid-cols-4 text-xs">
                  <div className="px-2">
                    <p className="text-muted-foreground font-medium">PM2.5</p>
                    <p className="font-semibold text-primary mt-1">{formatPollutantValue(reading.pm25)}</p>
                  </div>
                  <div className="px-2">
                    <p className="text-muted-foreground font-medium">PM10</p>
                    <p className="font-semibold text-primary mt-1">{formatPollutantValue(reading.pm10)}</p>
                  </div>
                  <div className="px-2">
                    <p className="text-muted-foreground font-medium">NO₂</p>
                    <p className="font-semibold text-primary mt-1">{formatPollutantValue(reading.no2)}</p>
                  </div>
                  <div className="px-2">
                    <p className="text-muted-foreground font-medium">O₃</p>
                    <p className="font-semibold text-primary mt-1">{formatPollutantValue(reading.o3)}</p>
                  </div>
                </div>

                {/* Weather Conditions */}
                <div className="mt-3 flex flex-wrap gap-4 border-t border-border pt-3 text-xs">
                  <div className="flex items-center gap-1.5 text-muted-foreground">
                    <Thermometer className="h-3.5 w-3.5" />
                    <span>{reading.temperature?.toFixed(1)}°C</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-muted-foreground">
                    <Droplets className="h-3.5 w-3.5" />
                    <span>{reading.humidity?.toFixed(0)}%</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-muted-foreground">
                    <Wind className="h-3.5 w-3.5" />
                    <span>{reading.wind_speed?.toFixed(1)} m/s</span>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
