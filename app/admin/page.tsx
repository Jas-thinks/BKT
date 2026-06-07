"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { createClient } from "@supabase/supabase-js"

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

interface Job {
  id: number
  company_name: string
  role: string
  apply_link: string | null
  created_at: string
}

export default function Admin() {
  const router = useRouter()
  const [isAdmin, setIsAdmin] = useState(false)

  // 🔐 SAFE ADMIN GUARD
  useEffect(() => {
    if (typeof window === "undefined") return

    const adminValue = localStorage.getItem("admin")

    if (adminValue !== "true") {
      router.replace("/")
    } else {
      setIsAdmin(true)
    }
  }, [router])

  // ---------------- JOBS ----------------
  const [company_name, setCompany] = useState("")
  const [role, setRole] = useState("")
  const [apply_link, setApplyLink] = useState("")

  // ---------------- DEALS ----------------
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")

  // ---------------- REVIEWS ----------------
  const [reviewText, setReviewText] = useState("")
  const [reviewName, setReviewName] = useState("")

  // ---------------- ADD JOB ----------------
  async function addJob() {
    if (!company_name || !role) {
      alert("Please fill in company name and role for the job.")
      return
    }
    const { error } = await supabase.from("jobs").insert([
      { company_name, role, apply_link: apply_link || null }
    ])

    if (error) {
      alert("Error adding job ❌: " + error.message)
      return
    }
    alert("Job added successfully! 🚀")
    setCompany("")
    setRole("")
    setApplyLink("")
  }

  // ---------------- ADD DEAL ----------------
  async function addDeal() {
    if (!title) {
      alert("Please enter a deal title.")
      return
    }
    const { error } = await supabase.from("deals").insert([
      { title, description: description || "Steaming hot local specials." }
    ])

    if (error) {
      alert("Error adding deal ❌: " + error.message)
      return
    }
    alert("Deal added successfully! 🚀")
    setTitle("")
    setDescription("")
  }

  // ---------------- ADD REVIEW ----------------
  async function addReview() {
    if (!reviewText) {
      alert("Please enter review comments.")
      return
    }
    const { error } = await supabase.from("reviews").insert([
      { text: reviewText, rating: 5, name: reviewName || "Verified Guest" }
    ])

    if (error) {
      alert("Error adding review ❌: " + error.message)
      return
    }
    alert("Review added successfully! 🚀")
    setReviewText("")
    setReviewName("")
  }

  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-[#0b0705] flex items-center justify-center">
        <p className="text-[#d6c6b8] animate-pulse">Verifying security credentials...</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#0b0705] text-[#f4ebe4] py-8 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Ambient warm glows */}
      <div className="absolute inset-0 bg-radial-gradient from-[#ea580c]/5 via-transparent to-transparent opacity-50 pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10">
        
        {/* HEADER */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-10 pb-6 border-b border-[#ea580c]/10">
          <div>
            <h1 className="text-3xl font-black text-white tracking-tight flex items-center gap-2">
              <span>Admin Console</span>
              <span className="text-[10px] px-2 py-0.5 rounded-lg bg-[#ea580c]/10 text-[#ea580c] border border-[#ea580c]/20 font-bold uppercase tracking-wider">
                Console Mode
              </span>
            </h1>
            <p className="text-[#d6c6b8] text-sm mt-1">Manage BKT career openings, food deals, and verify reviews.</p>
          </div>
          <button 
            onClick={() => router.push("/")}
            className="px-4 py-2 bg-white/5 hover:bg-[#ea580c]/10 hover:text-[#ea580c] text-[#d6c6b8] text-sm font-semibold rounded-xl transition-all border border-white/10 hover:border-[#ea580c]/20 cursor-pointer"
          >
            ← View Dashboard
          </button>
        </div>

        {/* ADMIN PANELS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* JOBS SECTION */}
          <section className="p-6 rounded-2xl bg-[#150e0b] border border-[#ea580c]/15 shadow-xl space-y-4">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              💼 Publish Job Opening
            </h2>
            <div className="space-y-3">
              <input
                placeholder="Company Name (e.g. Bunty Ki Tapree)"
                value={company_name}
                onChange={(e) => setCompany(e.target.value)}
                className="w-full px-4 py-2.5 bg-[#0b0705] border border-[#ea580c]/15 rounded-xl text-white placeholder-slate-600 focus:outline-none focus:border-[#ea580c]/50 transition-colors text-sm"
              />
              <input
                placeholder="Role Title (e.g. Delivery Executive)"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full px-4 py-2.5 bg-[#0b0705] border border-[#ea580c]/15 rounded-xl text-white placeholder-slate-600 focus:outline-none focus:border-[#ea580c]/50 transition-colors text-sm"
              />
              <input
                placeholder="Optional Application Link (HTTPS)"
                value={apply_link}
                onChange={(e) => setApplyLink(e.target.value)}
                className="w-full px-4 py-2.5 bg-[#0b0705] border border-[#ea580c]/15 rounded-xl text-white placeholder-slate-600 focus:outline-none focus:border-[#ea580c]/50 transition-colors text-sm"
              />
              <button 
                onClick={addJob}
                className="w-full py-2.5 bg-[#ea580c] hover:bg-[#f97316] text-slate-950 font-black rounded-xl transition-colors text-sm cursor-pointer"
              >
                Publish Job Role
              </button>
            </div>
          </section>

          {/* DEALS SECTION */}
          <section className="p-6 rounded-2xl bg-[#150e0b] border border-[#ea580c]/15 shadow-xl space-y-4">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              🔥 Publish Food Deal
            </h2>
            <div className="space-y-3">
              <input
                placeholder="Deal Title (e.g. Cutting Chai + Samosa Combo ₹49)"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-4 py-2.5 bg-[#0b0705] border border-[#ea580c]/15 rounded-xl text-white placeholder-slate-600 focus:outline-none focus:border-[#ea580c]/50 transition-colors text-sm"
              />
              <textarea
                placeholder="Short attractive food description..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={2}
                className="w-full px-4 py-2.5 bg-[#0b0705] border border-[#ea580c]/15 rounded-xl text-white placeholder-slate-600 focus:outline-none focus:border-[#ea580c]/50 transition-colors text-sm resize-none"
              />
              <button 
                onClick={addDeal}
                className="w-full py-2.5 bg-[#ea580c] hover:bg-[#f97316] text-slate-950 font-black rounded-xl transition-colors text-sm cursor-pointer"
              >
                Publish Deal
              </button>
            </div>
          </section>

          {/* REVIEWS SECTION */}
          <section className="p-6 rounded-2xl bg-[#150e0b] border border-[#ea580c]/15 shadow-xl space-y-4 md:col-span-2">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              ⭐ Publish Verified Testimonial
            </h2>
            <div className="space-y-3">
              <input
                placeholder="Guest Name (e.g. Amit Sharma)"
                value={reviewName}
                onChange={(e) => setReviewName(e.target.value)}
                className="w-full px-4 py-2.5 bg-[#0b0705] border border-[#ea580c]/15 rounded-xl text-white placeholder-slate-600 focus:outline-none focus:border-[#ea580c]/50 transition-colors text-sm"
              />
              <textarea
                placeholder="Verified review comments..."
                value={reviewText}
                onChange={(e) => setReviewText(e.target.value)}
                rows={3}
                className="w-full px-4 py-2.5 bg-[#0b0705] border border-[#ea580c]/15 rounded-xl text-white placeholder-slate-600 focus:outline-none focus:border-[#ea580c]/50 transition-colors text-sm resize-none"
              />
              <button 
                onClick={addReview}
                className="w-full py-2.5 bg-[#ea580c] hover:bg-[#f97316] text-slate-950 font-black rounded-xl transition-colors text-sm cursor-pointer"
              >
                Publish Review
              </button>
            </div>
          </section>

        </div>
      </div>
    </div>
  )
}