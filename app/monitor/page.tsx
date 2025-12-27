import { createClient } from "@/lib/supabase/server"
import { PollutionMap } from "@/components/pollution-map"
import { StationList } from "@/components/station-list"
import { ActiveAlerts } from "@/components/active-alerts"
import { MapPin, AlertTriangle, Eye } from "lucide-react"

export const dynamic = "force-dynamic"

export default async function MonitorPage() {
  const supabase = await createClient()

  const { data: stations } = await supabase
    .from("monitoring_stations")
    .select("*")
    .eq("is_active", true)
    .order("city", { ascending: true })

  const { data: latestReadings } = await supabase
    .from("pollution_readings")
    .select(`
      *,
      monitoring_stations (
        id,
        name,
        location,
        city,
        latitude,
        longitude
      )
    `)
    .in("station_id", stations?.map((s) => s.id) || [])
    .order("timestamp", { ascending: false })

  const stationReadings = latestReadings?.reduce(
    (acc, reading) => {
      const stationId = reading.station_id
      if (!acc[stationId]) {
        acc[stationId] = reading
      }
      return acc
    },
    {} as Record<string, any>,
  )

  const { data: alerts } = await supabase
    .from("pollution_alerts")
    .select(`
      *,
      monitoring_stations (
        name,
        city
      )
    `)
    .eq("is_active", true)
    .order("timestamp", { ascending: false })
    .limit(5)

  const totalStations = stations?.length || 0
  const activeAlerts = alerts?.length || 0
  const avgAQI =
    stations && stationReadings
      ? Math.round(
          stations.reduce((sum, station) => {
            const reading = stationReadings[station.id]
            return sum + (reading?.aqi || 0)
          }, 0) / totalStations,
        )
      : 0

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b border-border bg-white px-6 py-8">
        <div className="mx-auto max-w-7xl">
          <h1 className="mb-2 text-4xl font-bold text-primary">Air Quality Monitoring</h1>
          <p className="text-muted-foreground">
            Real-time pollution data from {totalStations} monitoring stations across India
          </p>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="border-b border-border bg-muted/30 px-6 py-6">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-4 md:grid-cols-4">
            <div className="rounded-lg border border-border bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Monitoring Stations</p>
                  <p className="mt-2 text-3xl font-bold text-primary">{totalStations}</p>
                </div>
                <MapPin className="h-8 w-8 text-accent/40" />
              </div>
            </div>

            <div className="rounded-lg border border-border bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Average AQI</p>
                  <p className="mt-2 text-3xl font-bold text-primary">{avgAQI}</p>
                </div>
                <Eye className="h-8 w-8 text-accent/40" />
              </div>
            </div>

            <div className="rounded-lg border border-border bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Active Alerts</p>
                  <p className="mt-2 text-3xl font-bold text-destructive">{activeAlerts}</p>
                </div>
                <AlertTriangle className="h-8 w-8 text-destructive/40" />
              </div>
            </div>

            <div className="rounded-lg border border-border bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Last Updated</p>
                  <p className="mt-2 text-sm font-medium text-primary">Just now</p>
                </div>
                <div className="h-3 w-3 rounded-full bg-accent animate-pulse"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="mx-auto max-w-7xl px-6 py-8">
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-8">
            <PollutionMap stations={stations || []} readings={stationReadings || {}} />
            <StationList stations={stations || []} readings={stationReadings || {}} />
          </div>
          <div>
            <ActiveAlerts alerts={alerts || []} />
          </div>
        </div>
      </div>
    </div>
  )
}
