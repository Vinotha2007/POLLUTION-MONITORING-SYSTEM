"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"

interface ReportFormProps {
  userId: string
}

export function ReportForm({ userId }: ReportFormProps) {
  const [reportType, setReportType] = useState("")
  const [description, setDescription] = useState("")
  const [latitude, setLatitude] = useState("")
  const [longitude, setLongitude] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)
  const router = useRouter()

  const handleGetLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLatitude(position.coords.latitude.toFixed(6))
          setLongitude(position.coords.longitude.toFixed(6))
        },
        (error) => {
          setError("Unable to get your location. Please enter manually.")
        },
      )
    } else {
      setError("Geolocation is not supported by your browser.")
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setError(null)

    try {
      const supabase = createClient()

      const { error: submitError } = await supabase.from("community_reports").insert({
        user_id: userId,
        report_type: reportType,
        description,
        latitude: Number.parseFloat(latitude),
        longitude: Number.parseFloat(longitude),
        status: "pending",
      })

      if (submitError) throw submitError

      setSuccess(true)
      setReportType("")
      setDescription("")
      setLatitude("")
      setLongitude("")

      // Refresh the page after success
      setTimeout(() => {
        router.refresh()
        setSuccess(false)
      }, 2000)
    } catch (err: any) {
      setError(err.message || "Failed to submit report")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Submit Pollution Report</CardTitle>
        <CardDescription>
          Report pollution incidents you observe in your area to help validate sensor data
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="report-type">Type of Pollution</Label>
            <Select value={reportType} onValueChange={setReportType} required>
              <SelectTrigger id="report-type">
                <SelectValue placeholder="Select pollution type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="smoke">Smoke/Fire</SelectItem>
                <SelectItem value="dust">Dust/Construction</SelectItem>
                <SelectItem value="industrial">Industrial Emissions</SelectItem>
                <SelectItem value="vehicle">Vehicle Emissions</SelectItem>
                <SelectItem value="burning">Waste Burning</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              placeholder="Describe what you observed..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
              rows={4}
            />
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="latitude">Latitude</Label>
              <Input
                id="latitude"
                type="number"
                step="any"
                placeholder="28.6139"
                value={latitude}
                onChange={(e) => setLatitude(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="longitude">Longitude</Label>
              <Input
                id="longitude"
                type="number"
                step="any"
                placeholder="77.2090"
                value={longitude}
                onChange={(e) => setLongitude(e.target.value)}
                required
              />
            </div>
          </div>

          <Button type="button" variant="outline" onClick={handleGetLocation} className="w-full bg-transparent">
            Use My Current Location
          </Button>

          {error && <p className="text-sm text-red-600">{error}</p>}

          {success && (
            <div className="rounded-lg bg-emerald-50 p-4 text-emerald-900">
              <p className="font-medium">Report submitted successfully!</p>
              <p className="text-sm">Thank you for helping improve air quality monitoring.</p>
            </div>
          )}

          <Button type="submit" disabled={isSubmitting} className="w-full">
            {isSubmitting ? "Submitting..." : "Submit Report"}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
