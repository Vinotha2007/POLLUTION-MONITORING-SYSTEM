"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"
import { MapPin, Heart, X } from "lucide-react"

interface ProfileSettingsFormProps {
  user: any
  profile: any
}

export function ProfileSettingsForm({ user, profile }: ProfileSettingsFormProps) {
  const router = useRouter()
  const supabase = createClient()

  const [fullName, setFullName] = useState(profile?.full_name || "")
  const [age, setAge] = useState(profile?.age || "")
  const [homeLocation, setHomeLocation] = useState(profile?.home_location || "")
  const [homeLatitude, setHomeLatitude] = useState(profile?.home_latitude || "")
  const [homeLongitude, setHomeLongitude] = useState(profile?.home_longitude || "")
  const [healthConditions, setHealthConditions] = useState<string[]>(profile?.health_conditions || [])
  const [newCondition, setNewCondition] = useState("")
  const [isSaving, setIsSaving] = useState(false)
  const [message, setMessage] = useState("")

  const addHealthCondition = () => {
    if (newCondition.trim() && !healthConditions.includes(newCondition.trim())) {
      setHealthConditions([...healthConditions, newCondition.trim()])
      setNewCondition("")
    }
  }

  const removeHealthCondition = (condition: string) => {
    setHealthConditions(healthConditions.filter((c) => c !== condition))
  }

  const getCurrentLocation = () => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setHomeLatitude(position.coords.latitude.toString())
          setHomeLongitude(position.coords.longitude.toString())
          setMessage("Location captured successfully!")
          setTimeout(() => setMessage(""), 3000)
        },
        (error) => {
          setMessage("Unable to get location. Please enter manually.")
          setTimeout(() => setMessage(""), 3000)
        },
      )
    } else {
      setMessage("Geolocation is not supported by your browser")
      setTimeout(() => setMessage(""), 3000)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSaving(true)
    setMessage("")

    try {
      const updateData = {
        full_name: fullName || null,
        age: age ? Number.parseInt(age) : null,
        home_location: homeLocation || null,
        home_latitude: homeLatitude ? Number.parseFloat(homeLatitude) : null,
        home_longitude: homeLongitude ? Number.parseFloat(homeLongitude) : null,
        health_conditions: healthConditions,
        updated_at: new Date().toISOString(),
      }

      const { error } = await supabase.from("profiles").upsert({ id: user.id, ...updateData })

      if (error) throw error

      setMessage("Profile updated successfully!")
      setTimeout(() => {
        router.push("/dashboard")
        router.refresh()
      }, 1000)
    } catch (error: any) {
      console.error("[v0] Error updating profile:", error)
      setMessage("Error updating profile: " + error.message)
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Heart className="h-5 w-5" />
            Personal Information
          </CardTitle>
          <CardDescription>Update your basic profile information</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="fullName">Full Name</Label>
            <Input
              id="fullName"
              placeholder="Enter your full name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
            />
          </div>

          <div>
            <Label htmlFor="age">Age</Label>
            <Input
              id="age"
              type="number"
              placeholder="Enter your age"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              min="1"
              max="120"
            />
          </div>

          <div>
            <Label htmlFor="healthConditions">Health Conditions</Label>
            <div className="flex gap-2">
              <Input
                id="healthConditions"
                placeholder="e.g., Asthma, Heart Disease"
                value={newCondition}
                onChange={(e) => setNewCondition(e.target.value)}
                onKeyPress={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault()
                    addHealthCondition()
                  }
                }}
              />
              <Button type="button" onClick={addHealthCondition} variant="outline">
                Add
              </Button>
            </div>
            {healthConditions.length > 0 && (
              <div className="mt-2 flex flex-wrap gap-2">
                {healthConditions.map((condition) => (
                  <Badge key={condition} variant="secondary" className="gap-1">
                    {condition}
                    <button
                      type="button"
                      onClick={() => removeHealthCondition(condition)}
                      className="ml-1 hover:text-red-600"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </Badge>
                ))}
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MapPin className="h-5 w-5" />
            Home Location
          </CardTitle>
          <CardDescription>Set your home location to receive personalized alerts</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="homeLocation">Location Name</Label>
            <Input
              id="homeLocation"
              placeholder="e.g., Connaught Place, New Delhi"
              value={homeLocation}
              onChange={(e) => setHomeLocation(e.target.value)}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <Label htmlFor="latitude">Latitude</Label>
              <Input
                id="latitude"
                type="number"
                step="any"
                placeholder="28.6139"
                value={homeLatitude}
                onChange={(e) => setHomeLatitude(e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="longitude">Longitude</Label>
              <Input
                id="longitude"
                type="number"
                step="any"
                placeholder="77.2090"
                value={homeLongitude}
                onChange={(e) => setHomeLongitude(e.target.value)}
              />
            </div>
          </div>

          <Button type="button" onClick={getCurrentLocation} variant="outline" className="w-full bg-transparent">
            <MapPin className="mr-2 h-4 w-4" />
            Use Current Location
          </Button>
        </CardContent>
      </Card>

      {message && (
        <div
          className={`rounded-lg p-4 text-center ${
            message.includes("Error") ? "bg-red-50 text-red-900" : "bg-emerald-50 text-emerald-900"
          }`}
        >
          {message}
        </div>
      )}

      <div className="flex gap-4">
        <Button type="submit" disabled={isSaving} className="flex-1">
          {isSaving ? "Saving..." : "Save Profile"}
        </Button>
        <Button type="button" variant="outline" onClick={() => router.push("/dashboard")}>
          Cancel
        </Button>
      </div>
    </form>
  )
}
