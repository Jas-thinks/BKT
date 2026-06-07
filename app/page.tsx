import { createClient } from "@supabase/supabase-js"
import TapriClient from "@/components/TapriClient"

// Disable static caching for dynamic Supabase tables
export const revalidate = 0

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

export default async function Home() {
  const { data: deals } = await supabase.from("deals").select("*").order("created_at", { ascending: false })
  const { data: jobs } = await supabase.from("jobs").select("*").order("created_at", { ascending: false })
  const { data: menu } = await supabase.from("menu_items").select("*").order("price", { ascending: true })
  const { data: reviews } = await supabase.from("reviews").select("*").order("created_at", { ascending: false })

  return (
    <TapriClient 
      initialDeals={deals || []} 
      initialJobs={jobs || []} 
      initialMenu={menu || []} 
      initialReviews={reviews || []} 
    />
  )
}