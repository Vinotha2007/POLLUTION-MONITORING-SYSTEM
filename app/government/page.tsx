import { createClient } from "@/lib/supabase/server"
import { CityOverview } from "@/components/government/city-overview"
import { PollutionHeatmap } from "@/components/government/pollution-heatmap"
import { TrendAnalytics } from "@/components/government/trend-analytics"
import { ActionManagement } from "@/components/government/action-management"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { BarChart3, TrendingUp, Map, Zap } from "lucide-react"

export const dynamic = "force-dynamic"

export default async function GovernmentDashboard() {
  const supabase = await createClient()

  const { data: stations } = await supabase
    .from("monitoring_stations")
    .select("*")
    .eq("is_active", true)
    .order("city", { ascending: true })

  const { data: latestReadings } = await supabase
    .from("pollution_readings")
    .select("*")
    .order("timestamp", { ascending: false })
    .limit(100)

  const { data: predictions } = await supabase
    .from("pollution_predictions")
    .select(`
      *,
      monitoring_stations (city)
    `)
    .gte("prediction_time", new Date().toISOString())
    .order("prediction_time", { ascending: true })

  const { data: activeAlerts } = await supabase
    .from("pollution_alerts")
    .select(`
      *,
      monitoring_stations (name, city)
    `)
    .eq("is_active", true)
    .order("timestamp", { ascending: false })

  const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
  const { data: historicalData } = await supabase
    .from("pollution_readings")
    .select("*")
    .gte("timestamp", sevenDaysAgo.toISOString())
    .order("timestamp", { ascending: true })

  const readingsByStation = latestReadings?.reduce(
    (acc, reading) => {
      if (!acc[reading.station_id]) {
        acc[reading.station_id] = reading
      }
      return acc
    },
    {} as Record<string, any>,
  )

  const cities = Array.from(new Set(stations?.map((s) => s.city) || []))

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b border-border bg-gradient-to-r from-primary to-secondary px-6 py-8 text-white">
        <div className="mx-auto max-w-7xl">
          <h1 className="mb-2 text-4xl font-bold">Government Analytics Dashboard</h1>
          <p className="text-white/80">
            City-wide monitoring, predictive intelligence, and GRAP management for policy makers
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 py-8">
        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="grid w-full grid-cols-2 sm:grid-cols-4 bg-muted">
            <TabsTrigger value="overview" className="flex items-center gap-2">
              <BarChart3 className="h-4 w-4" />
              <span className="hidden sm:inline">Overview</span>
            </TabsTrigger>
            <TabsTrigger value="heatmap" className="flex items-center gap-2">
              <Map className="h-4 w-4" />
              <span className="hidden sm:inline">Heatmap</span>
            </TabsTrigger>
            <TabsTrigger value="trends" className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4" />
              <span className="hidden sm:inline">Trends</span>
            </TabsTrigger>
            <TabsTrigger value="actions" className="flex items-center gap-2">
              <Zap className="h-4 w-4" />
              <span className="hidden sm:inline">Actions</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6 mt-6">
            <CityOverview
              stations={stations || []}
              readings={readingsByStation || {}}
              predictions={predictions || []}
              alerts={activeAlerts || []}
            />
          </TabsContent>

          <TabsContent value="heatmap" className="space-y-6 mt-6">
            <PollutionHeatmap stations={stations || []} readings={readingsByStation || {}} cities={cities} />
          </TabsContent>

          <TabsContent value="trends" className="space-y-6 mt-6">
            <TrendAnalytics historicalData={historicalData || []} stations={stations || []} />
          </TabsContent>

          <TabsContent value="actions" className="space-y-6 mt-6">
            <ActionManagement alerts={activeAlerts || []} predictions={predictions || []} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
