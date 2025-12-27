import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { ProfileSettingsForm } from "@/components/profile-settings-form"

export const dynamic = "force-dynamic"

export default async function SettingsPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/auth/login")
  }

  const { data: profile } = await supabase.from("profiles").select("*").eq("id", user.id).maybeSingle()

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="border-b bg-white px-6 py-8">
        <div className="mx-auto max-w-3xl">
          <h1 className="mb-2 text-4xl font-bold text-slate-900">Profile Settings</h1>
          <p className="text-lg text-slate-600">Manage your profile and location preferences</p>
        </div>
      </div>

      <div className="mx-auto max-w-3xl px-6 py-8">
        <ProfileSettingsForm user={user} profile={profile} />
      </div>
    </div>
  )
}
