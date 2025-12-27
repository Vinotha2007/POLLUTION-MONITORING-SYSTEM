"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { getAQICategory } from "@/lib/aqi-utils"
import { MapPin } from "lucide-react"
import { useState } from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"

interface Station {
  id: string
  name: string
  location: string
  city: string
  latitude: number
  longitude: number
}

interface PollutionMapProps {
  stations: Station[]
  readings: Record<string, any>
}

export function PollutionMap({ stations, readings }: PollutionMapProps) {
  const [selectedStation, setSelectedStation] = useState<Station | null>(null)
  const selectedReading = selectedStation ? readings[selectedStation.id] : null

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>Pollution Map</CardTitle>
          <CardDescription>Click on stations to view detailed readings</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="relative aspect-video w-full overflow-hidden rounded-lg border bg-slate-100">
            {/* Map visualization - simplified for demo */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="grid w-full grid-cols-2 gap-4 p-8 md:grid-cols-3">
                {stations.slice(0, 6).map((station) => {
                  const reading = readings[station.id]
                  const aqi = reading?.aqi || 0
                  const category = getAQICategory(aqi)

                  return (
                    <button
                      key={station.id}
                      onClick={() => setSelectedStation(station)}
                      className="flex flex-col items-center gap-2 rounded-lg bg-white p-4 shadow-sm transition-all hover:scale-105 hover:shadow-md cursor-pointer"
                    >
                      <div className={`flex h-12 w-12 items-center justify-center rounded-full ${category.color}`}>
                        <MapPin className="h-6 w-6 text-white" />
                      </div>
                      <div className="text-center">
                        <p className="text-xs font-medium text-slate-900">{station.city}</p>
                        <p className="text-2xl font-bold text-slate-900">{aqi}</p>
                        <p className="text-xs text-slate-600">{category.name}</p>
                      </div>
                    </button>
                  )
                })}
              </div>
            </div>
          </div>

          {/* City Legend */}
          <div className="mt-4 flex flex-wrap gap-2">
            {Array.from(new Set(stations.map((s) => s.city))).map((city) => (
              <Badge key={city} variant="outline">
                {city}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>

      <Dialog open={!!selectedStation} onOpenChange={(open) => !open && setSelectedStation(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{selectedStation?.name}</DialogTitle>
            <DialogDescription>
              {selectedStation?.location}, {selectedStation?.city}
            </DialogDescription>
          </DialogHeader>
          {selectedReading && (
            <div className="space-y-4">
              <div className="rounded-lg border p-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Air Quality Index</span>
                  <span className="text-3xl font-bold">{selectedReading.aqi}</span>
                </div>
                <Badge className={`mt-2 ${getAQICategory(selectedReading.aqi).color}`}>
                  {getAQICategory(selectedReading.aqi).name}
                </Badge>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-lg border p-3">
                  <p className="text-xs text-slate-600">PM2.5</p>
                  <p className="text-lg font-semibold">{selectedReading.pm25} µg/m³</p>
                </div>
                <div className="rounded-lg border p-3">
                  <p className="text-xs text-slate-600">PM10</p>
                  <p className="text-lg font-semibold">{selectedReading.pm10} µg/m³</p>
                </div>
                <div className="rounded-lg border p-3">
                  <p className="text-xs text-slate-600">NO₂</p>
                  <p className="text-lg font-semibold">{selectedReading.no2} µg/m³</p>
                </div>
                <div className="rounded-lg border p-3">
                  <p className="text-xs text-slate-600">SO₂</p>
                  <p className="text-lg font-semibold">{selectedReading.so2} µg/m³</p>
                </div>
                <div className="rounded-lg border p-3">
                  <p className="text-xs text-slate-600">CO</p>
                  <p className="text-lg font-semibold">{selectedReading.co} µg/m³</p>
                </div>
                <div className="rounded-lg border p-3">
                  <p className="text-xs text-slate-600">O₃</p>
                  <p className="text-lg font-semibold">{selectedReading.o3} µg/m³</p>
                </div>
              </div>

              <div className="rounded-lg bg-slate-50 p-3">
                <p className="text-xs text-slate-600">Coordinates</p>
                <p className="text-sm font-medium">
                  {selectedStation?.latitude}°N, {selectedStation?.longitude}°E
                </p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  )
}
