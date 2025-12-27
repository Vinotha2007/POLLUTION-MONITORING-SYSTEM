"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Bell, MapPin, Heart, Settings } from "lucide-react"
import Link from "next/link"

interface PersonalDashboardProps {
  user: any
  profile: any
  alerts: any[]
}

export function PersonalDashboard({ user, profile, alerts }: PersonalDashboardProps) {
  return (
    <div className="min-h-screen bg-slate-50">
      <div className="border-b bg-white px-6 py-8">
        <div className="mx-auto max-w-7xl">
          <h1 className="mb-2 text-4xl font-bold text-slate-900">My Dashboard</h1>
          <p className="text-lg text-slate-600">Personalized air quality insights and health alerts</p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 py-8">
        <div className="grid gap-8 md:grid-cols-3">
          <div className="md:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bell className="h-5 w-5" />
                  Recent Alerts
                </CardTitle>
                <CardDescription>Pollution alerts for your area</CardDescription>
              </CardHeader>
              <CardContent>
                {alerts.length === 0 ? (
                  <p className="text-center text-sm text-slate-500 py-8">
                    No alerts yet. We'll notify you when pollution levels change in your area.
                  </p>
                ) : (
                  <div className="space-y-3">
                    {alerts.map((alert) => (
                      <div key={alert.id} className="rounded-lg border p-4">
                        <div className="mb-2 flex items-center justify-between">
                          <p className="font-medium text-slate-900">
                            {alert.pollution_alerts?.monitoring_stations?.name}
                          </p>
                          <Badge variant={alert.is_read ? "outline" : "default"}>
                            {alert.is_read ? "Read" : "New"}
                          </Badge>
                        </div>
                        <p className="text-sm text-slate-600">{alert.pollution_alerts?.message}</p>
                        <p className="mt-2 text-xs text-slate-500">{new Date(alert.created_at).toLocaleString()}</p>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="h-5 w-5" />
                  Your Locations
                </CardTitle>
                <CardDescription>Monitor air quality at places you care about</CardDescription>
              </CardHeader>
              <CardContent>
                {profile?.home_location ? (
                  <div className="rounded-lg border p-4">
                    <p className="font-medium text-slate-900">Home</p>
                    <p className="text-sm text-slate-600">{profile.home_location}</p>
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <p className="text-sm text-slate-500 mb-4">No locations saved yet</p>
                    <Button variant="outline" asChild>
                      <Link href="/dashboard/settings">Add Location</Link>
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Heart className="h-5 w-5" />
                  Health Profile
                </CardTitle>
              </CardHeader>
              <CardContent>
                {profile ? (
                  <div className="space-y-3">
                    <div>
                      <p className="text-sm text-slate-600">Name</p>
                      <p className="font-medium text-slate-900">{profile.full_name || "Not set"}</p>
                    </div>
                    <div>
                      <p className="text-sm text-slate-600">Age</p>
                      <p className="font-medium text-slate-900">{profile.age || "Not set"}</p>
                    </div>
                    <div>
                      <p className="text-sm text-slate-600">Health Conditions</p>
                      {profile.health_conditions && profile.health_conditions.length > 0 ? (
                        <div className="mt-1 flex flex-wrap gap-1">
                          {profile.health_conditions.map((condition: string) => (
                            <Badge key={condition} variant="outline">
                              {condition}
                            </Badge>
                          ))}
                        </div>
                      ) : (
                        <p className="font-medium text-slate-900">None reported</p>
                      )}
                    </div>
                  </div>
                ) : (
                  <p className="text-sm text-slate-500">Loading profile...</p>
                )}
                <Button className="mt-4 w-full bg-transparent" variant="outline" asChild>
                  <Link href="/dashboard/settings">
                    <Settings className="mr-2 h-4 w-4" />
                    Edit Profile
                  </Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-blue-50 to-emerald-50">
              <CardHeader>
                <CardTitle className="text-lg">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button className="w-full" asChild>
                  <Link href="/monitor">View Live Map</Link>
                </Button>
                <Button className="w-full bg-transparent" variant="outline" asChild>
                  <Link href="/predictions">Check Forecasts</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
