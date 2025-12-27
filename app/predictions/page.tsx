import { createClient } from "@/lib/supabase/server"
import { PredictionChart } from "@/components/prediction-chart"
import { PredictionCards } from "@/components/prediction-cards"
import { HealthRecommendations } from "@/components/health-recommendations"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { TrendingUp } from "lucide-react"

export const dynamic = "force-dynamic"

export default async function PredictionsPage() {
  const supabase = await createClient()

  const { data: stations } = await supabase
    .from("monitoring_stations")
    .select("*")
    .eq("is_active", true)
    .order("city", { ascending: true })

  const { data: predictions } = await supabase
    .from("pollution_predictions")
    .select(`
      *,
      monitoring_stations (
        id,
        name,
        city,
        location
      )
    `)
    .gte("prediction_time", new Date().toISOString())
    .order("prediction_time", { ascending: true })

  const { data: currentReadings } = await supabase
    .from("pollution_readings")
    .select("station_id, aqi, timestamp")
    .order("timestamp", { ascending: false })

  const latestReadings = currentReadings?.reduce(
    (acc, reading) => {
      if (!acc[reading.station_id]) {
        acc[reading.station_id] = reading
      }
      return acc
    },
    {} as Record<string, any>,
  )

  const predictionsByStation = predictions?.reduce(
    (acc, pred) => {
      const stationId = pred.station_id
      if (!acc[stationId]) {
        acc[stationId] = []
      }
      acc[stationId].push(pred)
      return acc
    },
    {} as Record<string, any[]>,
  )

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b border-border bg-white px-6 py-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex items-center gap-3 mb-2">
            <TrendingUp className="h-8 w-8 text-accent" />
            <h1 className="text-4xl font-bold text-primary">Air Quality Predictions</h1>
          </div>
          <p className="text-muted-foreground">
            AI-powered 48-hour forecasts for pollution levels and health recommendations
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 py-8">
        <div className="mb-8">
          <PredictionCards predictions={predictions || []} currentReadings={latestReadings || {}} />
        </div>

        <div className="mb-8">
          <HealthRecommendations predictions={predictions || []} />
        </div>

        <Card className="border-border shadow-sm">
          <CardHeader>
            <CardTitle className="text-primary">Detailed Forecasts by City</CardTitle>
            <CardDescription>Hour-by-hour AQI predictions for the next 48 hours</CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue={stations?.[0]?.city || "Delhi"} className="w-full">
              <TabsList className="grid w-full gap-2 grid-cols-2 sm:grid-cols-3 md:grid-cols-5 bg-muted">
                {Array.from(new Set(stations?.map((s) => s.city))).map((city) => (
                  <TabsTrigger key={city} value={city} className="text-xs sm:text-sm">
                    {city}
                  </TabsTrigger>
                ))}
              </TabsList>
              {Array.from(new Set(stations?.map((s) => s.city))).map((city) => {
                const cityStations = stations?.filter((s) => s.city === city) || []
                return (
                  <TabsContent key={city} value={city} className="space-y-6 mt-6">
                    {cityStations.map((station) => (
                      <PredictionChart
                        key={station.id}
                        station={station}
                        predictions={predictionsByStation?.[station.id] || []}
                        currentReading={latestReadings?.[station.id]}
                      />
                    ))}
                  </TabsContent>
                )
              })}
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
