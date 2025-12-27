"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, Calendar, User } from "lucide-react"

interface CommunityReportsProps {
  reports: any[]
}

export function CommunityReports({ reports }: CommunityReportsProps) {
  const getStatusBadge = (status: string) => {
    switch (status) {
      case "resolved":
        return <Badge className="bg-emerald-500">Resolved</Badge>
      case "investigating":
        return <Badge className="bg-blue-500">Investigating</Badge>
      case "pending":
        return <Badge variant="outline">Pending</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const getReportTypeColor = (type: string) => {
    switch (type) {
      case "smoke":
        return "bg-slate-100 text-slate-700"
      case "dust":
        return "bg-amber-100 text-amber-700"
      case "industrial":
        return "bg-red-100 text-red-700"
      case "vehicle":
        return "bg-blue-100 text-blue-700"
      default:
        return "bg-slate-100 text-slate-700"
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Pollution Reports</CardTitle>
        <CardDescription>Citizen-reported pollution incidents from across the city</CardDescription>
      </CardHeader>
      <CardContent>
        {reports.length === 0 ? (
          <p className="text-center text-slate-600 py-8">No community reports yet. Be the first to report!</p>
        ) : (
          <div className="space-y-4">
            {reports.map((report) => (
              <div key={report.id} className="rounded-lg border bg-white p-4 transition-shadow hover:shadow-md">
                <div className="mb-3 flex items-start justify-between">
                  <div className="flex-1">
                    <div className="mb-2 flex items-center gap-2">
                      <Badge className={getReportTypeColor(report.report_type)}>{report.report_type}</Badge>
                      {getStatusBadge(report.status)}
                    </div>
                    <p className="text-slate-900">{report.description}</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-4 text-sm text-slate-600">
                  <div className="flex items-center gap-1">
                    <MapPin className="h-4 w-4" />
                    {report.latitude?.toFixed(4)}, {report.longitude?.toFixed(4)}
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    {new Date(report.created_at).toLocaleString()}
                  </div>
                  {report.profiles?.full_name && (
                    <div className="flex items-center gap-1">
                      <User className="h-4 w-4" />
                      {report.profiles.full_name}
                    </div>
                  )}
                </div>

                {report.image_url && (
                  <div className="mt-3">
                    <img
                      src={report.image_url || "/placeholder.svg"}
                      alt="Report evidence"
                      className="h-48 w-full rounded-lg object-cover"
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
