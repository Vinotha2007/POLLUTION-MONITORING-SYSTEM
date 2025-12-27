import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Activity, Gauge, TrendingUp, Users, AlertTriangle, MapPin } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <section className="relative overflow-hidden border-b bg-gradient-to-br from-primary via-primary/95 to-secondary px-6 py-20 md:py-32">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary rounded-full blur-3xl"></div>
        </div>

        <div className="mx-auto max-w-7xl relative z-10">
          <div className="flex flex-col items-center text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-accent/20 px-4 py-2 text-sm font-medium text-accent">
              <Activity className="h-4 w-4" />
              AI-Powered Environmental Monitoring System
            </div>

            <h1 className="mb-6 max-w-4xl text-balance text-5xl font-bold tracking-tight text-white md:text-6xl">
              Real-Time Air Quality Intelligence for Indian Cities
            </h1>

            <p className="mb-8 max-w-2xl text-pretty text-lg leading-relaxed text-white/80 md:text-xl">
              Predictive pollution alerts, government dashboards, and community engagement for cleaner, healthier
              cities.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <Button size="lg" variant="secondary" asChild className="h-12 px-8 text-base">
                <Link href="/monitor">Live Monitoring Map</Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                asChild
                className="h-12 px-8 text-base bg-white/10 border-white text-white hover:bg-white/20"
              >
                <Link href="/government">Government Dashboard</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b bg-white px-6 py-16">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 md:grid-cols-4">
            <div className="border-l-4 border-accent pl-4">
              <div className="text-4xl font-bold text-primary">14</div>
              <p className="mt-2 text-sm font-medium text-foreground">Monitoring Stations</p>
              <p className="mt-1 text-xs text-muted-foreground">Real-time data collection</p>
            </div>
            <div className="border-l-4 border-secondary pl-4">
              <div className="text-4xl font-bold text-primary">48 hrs</div>
              <p className="mt-2 text-sm font-medium text-foreground">Advance Forecasts</p>
              <p className="mt-1 text-xs text-muted-foreground">AI pollution predictions</p>
            </div>
            <div className="border-l-4 border-accent pl-4">
              <div className="text-4xl font-bold text-primary">7</div>
              <p className="mt-2 text-sm font-medium text-foreground">Pollutants Tracked</p>
              <p className="mt-1 text-xs text-muted-foreground">PM2.5, PM10, NO₂, SO₂, CO, O₃</p>
            </div>
            <div className="border-l-4 border-secondary pl-4">
              <div className="text-4xl font-bold text-primary">∞</div>
              <p className="mt-2 text-sm font-medium text-foreground">Scalable</p>
              <p className="mt-1 text-xs text-muted-foreground">100+ smart cities ready</p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-20 bg-muted/30">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12">
            <h2 className="text-4xl font-bold text-primary mb-2">Core Capabilities</h2>
            <p className="text-lg text-muted-foreground max-w-2xl">
              Enterprise-grade pollution monitoring with AI-powered predictions and government integration
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: MapPin,
                title: "Live Pollution Mapping",
                description: "Real-time AQI visualization across monitoring stations with interactive exploration",
              },
              {
                icon: TrendingUp,
                title: "48-Hour Predictions",
                description: "LSTM-based machine learning models for accurate pollution forecasting",
              },
              {
                icon: AlertTriangle,
                title: "Smart Health Alerts",
                description: "Personalized notifications based on location, health profile, and predictions",
              },
              {
                icon: Gauge,
                title: "Government Analytics",
                description: "Comprehensive dashboards for GRAP implementation and policy decisions",
              },
              {
                icon: Users,
                title: "Community Engagement",
                description: "Citizen reporting system for pollution incidents and data validation",
              },
              {
                icon: Activity,
                title: "Activity Recommendations",
                description: "Smart suggestions for outdoor activities based on air quality forecasts",
              },
            ].map((feature, idx) => (
              <Card key={idx} className="border border-border hover:border-accent transition-colors hover:shadow-lg">
                <CardHeader>
                  <feature.icon className="mb-3 h-8 w-8 text-accent" />
                  <CardTitle className="text-primary">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-20 bg-primary text-white">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="mb-4 text-4xl font-bold">For Government Authorities</h2>
          <p className="mb-8 text-lg text-white/80 leading-relaxed">
            Automated GRAP implementation, real-time monitoring dashboards, and actionable insights for environmental
            policy enforcement across Smart Cities
          </p>
          <Button size="lg" variant="secondary" asChild className="h-12 px-8 text-base">
            <Link href="/government">Access Government Dashboard</Link>
          </Button>
        </div>
      </section>

      {/* CTA Footer */}
      <section className="px-6 py-16 border-t">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="mb-4 text-3xl font-bold text-primary">Start Using AirGuard</h2>
          <p className="mb-8 text-muted-foreground">Real-time air quality data and predictions at your fingertips</p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button size="lg" asChild>
              <Link href="/auth/sign-up">Create Account</Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/monitor">Explore Now</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
