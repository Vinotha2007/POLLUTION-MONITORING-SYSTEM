import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { PersonalDashboard } from "@/components/personal-dashboard"

export const dynamic = "force-dynamic"

export default async function DashboardPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) {
    redirect("/auth/login")
  }

  const { data: profile } = await supabase.from("profiles").select("*").eq("id", user.id).maybeSingle()

  let userProfile = profile
  if (!userProfile) {
    const { data: newProfile } = await supabase
      .from("profiles")
      .insert({
        id: user.id,
        full_name: user.user_metadata?.full_name || null,
      })
      .select()
      .single()
    userProfile = newProfile
  }

  // Fetch user's alerts
  const { data: userAlerts } = await supabase
    .from("user_alerts")
    .select(`
      *,
      pollution_alerts (
        *,
        monitoring_stations (
          name,
          city
        )
      )
    `)
    .eq("user_id", user.id)
    .order("created_at", { ascending: false })
    .limit(10)

  return <PersonalDashboard user={user} profile={userProfile} alerts={userAlerts || []} />
}
