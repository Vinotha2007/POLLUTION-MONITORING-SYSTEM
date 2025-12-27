import { createClient } from "@/lib/supabase/server"
import { CommunityReports } from "@/components/community/community-reports"
import { ReportForm } from "@/components/community/report-form"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export const dynamic = "force-dynamic"

export default async function CommunityPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  // Fetch all community reports without the problematic join
  const { data: reports } = await supabase
    .from("community_reports")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(50)

  // Fetch user profiles separately for reports that have user_id
  let reportsWithProfiles = reports || []
  if (reports && reports.length > 0) {
    const userIds = [...new Set(reports.map((r) => r.user_id).filter(Boolean))]
    if (userIds.length > 0) {
      const { data: profiles } = await supabase.from("profiles").select("id, full_name").in("id", userIds)

      const profilesMap = new Map(profiles?.map((p) => [p.id, p]) || [])

      reportsWithProfiles = reports.map((report) => ({
        ...report,
        profiles: report.user_id ? profilesMap.get(report.user_id) : null,
      }))
    }
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="border-b bg-white px-6 py-8">
        <div className="mx-auto max-w-7xl">
          <h1 className="mb-2 text-4xl font-bold text-slate-900">Community Reports</h1>
          <p className="text-lg text-slate-600">Help validate pollution data by reporting incidents in your area</p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 py-8">
        <Tabs defaultValue="reports" className="w-full">
          <TabsList>
            <TabsTrigger value="reports">All Reports</TabsTrigger>
            {user && <TabsTrigger value="submit">Submit Report</TabsTrigger>}
          </TabsList>

          <TabsContent value="reports">
            <CommunityReports reports={reportsWithProfiles} />
          </TabsContent>

          {user && (
            <TabsContent value="submit">
              <ReportForm userId={user.id} />
            </TabsContent>
          )}
        </Tabs>
      </div>
    </div>
  )
}
