"use client"

import { useState, useMemo } from "react"
import { createClient } from "@supabase/supabase-js"

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

interface Deal {
  id: number
  title: string
  description: string
  created_at: string
}

interface Job {
  id: number
  company_name: string
  role: string
  apply_link: string | null
  created_at: string
}

interface MenuItem {
  id: number
  name: string
  price: number
  category: string
  image: string | null
  created_at: string
}

interface Review {
  id: number
  name: string | null
  rating: number | null
  text: string
  created_at: string
}

interface TapriClientProps {
  initialDeals: Deal[]
  initialJobs: Job[]
  initialMenu: MenuItem[]
  initialReviews: Review[]
}

// Map menu categories to high-quality Unsplash food images
const CATEGORY_IMAGES: Record<string, string> = {
  Beverages: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=500&q=80", // hot chai
  Eggs: "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=500&q=80", // eggs/omelette
  Sandwich: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=500&q=80", // grilled cheese
  Burgers: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=500&q=80", // burger
  Salads: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=500&q=80", // salad
  Wraps: "https://images.unsplash.com/photo-1626700051175-6518c4793f4f?auto=format&fit=crop&w=500&q=80", // wrap
  Snacks: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=500&q=80", // french fries
  Maggi: "https://images.unsplash.com/photo-1612927601601-6638404737ce?auto=format&fit=crop&w=500&q=80", // maggi/ramen
  Rice: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=500&q=80", // fried rice
  Meals: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=500&q=80", // full meal plate
}

const DEFAULT_FOOD_IMAGE = "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=500&q=80"

// Dynamic descriptions generator for menu items
function getItemDescription(name: string, category: string): string {
  const lowercaseName = name.toLowerCase()
  if (lowercaseName.includes("chai")) return "Aromatic house-blend tea brewed with freshly crushed ginger, cardamom, and lemongrass."
  if (lowercaseName.includes("vietnamese")) return "Strong drip coffee sweet-balanced with premium condensed milk served over ice."
  if (lowercaseName.includes("americano")) return "Smooth double-espresso shots watered down to bold perfection."
  if (lowercaseName.includes("coffee")) return "Freshly ground roasted coffee beans whipped with creamy whole milk."
  if (lowercaseName.includes("ice tea")) return "Chilled refreshing tea infused with sweet citrus and lemon zest."
  if (lowercaseName.includes("omelette")) return "Fluffy whisked eggs pan-seared with local spices, herbs, and soft onion."
  if (lowercaseName.includes("boiled")) return "Fresh farm eggs boiled to perfection, seasoned with pepper and rock salt."
  if (lowercaseName.includes("garlic sandwich")) return "Toasted sourdough loaded with garlic butter, fresh parsley, and melted cheddar."
  if (lowercaseName.includes("tandoori paneer")) return "Spiced tandoori paneer cubes pressed with capsicum in buttered bread."
  if (lowercaseName.includes("chocolate sandwich")) return "Sweet crispy sandwich stuffed with thick hazelnut chocolate spread."
  if (lowercaseName.includes("cheese sandwich")) return "Double-decker bread stuffed with melted mozzarella and fresh herb seasoning."
  if (lowercaseName.includes("chicken burger")) return "Crispy fried chicken breast fillet topped with crunchy lettuce and house mayo."
  if (lowercaseName.includes("aloo tikki burger")) return "Crispy potato tikki layered with sweet tamarind glaze, onions, and mint mayo."
  if (lowercaseName.includes("peri peri fries")) return "Crispy golden potato fries dusted with hot and tangy African peri-peri spices."
  if (lowercaseName.includes("french fries")) return "Classic salted hand-cut potato fries, served hot and crispy with ketchup."
  if (lowercaseName.includes("popcorn")) return "Crunchy bite-sized chicken nuggets seasoned in local tapri spices."
  if (lowercaseName.includes("cheese maggi")) return "Our classic street-style Maggi loaded with grated processed cheddar cheese."
  if (lowercaseName.includes("veg maggi")) return "Stir-fried instant noodles cooked with sweet corn, carrots, peas, and double tastemaker."
  if (lowercaseName.includes("plain maggi")) return "Classic hot comfort bowl of instant noodles made using authentic Maggi spices."
  if (lowercaseName.includes("fried rice")) return "Wok-tossed long grain basmati rice with crunchy green veggies and soy glaze."
  if (lowercaseName.includes("meal")) return "Wholesome homestyle plate containing sabzi, dal, rice, and fresh butter rotis."
  if (lowercaseName.includes("roti")) return "Freshly puffed whole wheat flatbread brushed with organic ghee."
  
  return `Freshly prepared street-style ${name.toLowerCase()}, made using local ingredients and Bunty's secret recipe.`
}

// Generate jobs info dynamically
function getJobDetails(role: string): { description: string; requirements: string[] } {
  const title = role.toLowerCase()
  if (title.includes("delivery")) {
    return {
      description: "Deliver piping hot tea kettles and crispy snacks to offices and residencies in our neighborhood with friendly hospitality.",
      requirements: [
        "Valid two-wheeler driving license and clean driving record",
        "Polite, helpful customer communication skills",
        "Thorough geographical knowledge of local streets and blocks",
        "Owns a smartphone for routing and order updates"
      ]
    }
  }
  if (title.includes("helper") || title.includes("service")) {
    return {
      description: "Assist our head chai master in preparing orders, arranging counter inventory, and maintaining a welcoming, spotless tapri seating area.",
      requirements: [
        "Punctual, organized, and energetic team player",
        "Friendly personality and ability to handle rush-hour queues",
        "Basic verbal communication in local language",
        "Willingness to learn kitchen hygiene practices"
      ]
    }
  }
  return {
    description: "Join Bunty Ki Tapree team to deliver premium local flavors, manage inventories, and keep the community spirits high.",
    requirements: [
      "Enthusiastic about food hospitality and customer service",
      "Punctual and reliable during morning or evening shift allocations",
      "Works well in a fast-paced environment",
      "Maintains clean personal presentation and workplace hygiene"
    ]
  }
}

// Simulated Instagram Posts Data with absolute high-quality loading Unsplash URLs
const INSTAGRAM_POSTS = [
  {
    id: 1,
    imageUrl: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=400&h=400&q=80",
    likes: "1.4k",
    comments: 88,
    caption: "Morning starts with Bunty's special cutting chai. ☕✨ #ChaiVibes"
  },
  {
    id: 2,
    imageUrl: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&w=400&h=400&q=80",
    likes: "942",
    comments: 31,
    caption: "Sizzling cheese maggi for the rainy evenings! 🍜🌧️ #ComfortFood"
  },
  {
    id: 3,
    imageUrl: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=400&h=400&q=80",
    likes: "2.1k",
    comments: 104,
    caption: "Our hot crispy Aloo Tikki Burger is ready for dinner! 🍔🔥"
  },
  {
    id: 4,
    imageUrl: "https://images.unsplash.com/photo-1626700051175-6518c4793f4f?auto=format&fit=crop&w=400&h=400&q=80",
    likes: "870",
    comments: 19,
    caption: "Freshly rolled Paneer Wraps packed with goodness. 🌯😋 #HealthySnacks"
  },
  {
    id: 5,
    imageUrl: "/logo1.jpeg", // Our own high-fidelity brand asset
    likes: "3.2k",
    comments: 145,
    caption: "The official signature logo of Bunty Ki Tapri! Gate No 02, IITBH Lane. ☕✨"
  },
  {
    id: 6,
    imageUrl: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=400&h=400&q=80",
    likes: "1.1k",
    comments: 45,
    caption: "Crispy salted fries are best enjoyed hot with friends! 🍟🤝"
  }
]

export default function TapriClient({
  initialDeals,
  initialJobs,
  initialMenu,
  initialReviews
}: TapriClientProps) {
  // Navigation State
  const [activeTab, setActiveTab] = useState("deals")

  // Menu Search and Filtering
  const [menuSearch, setMenuSearch] = useState("")
  // Set default selected category dynamically based on first item, fallback to "Beverages"
  const [selectedCategory, setSelectedCategory] = useState(
    initialMenu.length > 0 ? initialMenu[0].category : "Beverages"
  )

  // Reviews Data & Form State
  const [reviews, setReviews] = useState<Review[]>(initialReviews)
  const [reviewName, setReviewName] = useState("")
  const [reviewRating, setReviewRating] = useState(5)
  const [reviewText, setReviewText] = useState("")
  const [reviewLoading, setReviewLoading] = useState(false)

  // Jobs Modal/Application Form State
  const [selectedJobForApply, setSelectedJobForApply] = useState<Job | null>(null)
  const [applicantName, setApplicantName] = useState("")
  const [applicantEmail, setApplicantEmail] = useState("")
  const [applicantPhone, setApplicantPhone] = useState("")
  const [applicantNote, setApplicantNote] = useState("")
  const [applyLoading, setApplyLoading] = useState(false)
  const [applySuccess, setApplySuccess] = useState(false)

  // Extract categories dynamically (Exclude "All" to make design focused and clean)
  const categories = useMemo(() => {
    const list = new Set(initialMenu.map(item => item.category))
    return Array.from(list)
  }, [initialMenu])

  // Filter menu items.
  // If search is active, look across all categories. Otherwise, look only in the active category.
  const filteredMenu = useMemo(() => {
    return initialMenu.filter(item => {
      const matchSearch = item.name.toLowerCase().includes(menuSearch.toLowerCase())
      const matchCategory = menuSearch ? true : (item.category === selectedCategory)
      return matchSearch && matchCategory
    })
  }, [initialMenu, menuSearch, selectedCategory])

  // Submit Review Action
  async function handleSubmitReview(e: React.FormEvent) {
    e.preventDefault()
    if (!reviewName || !reviewText) {
      alert("Please enter both your name and review text.")
      return
    }

    setReviewLoading(true)
    const { data, error } = await supabase.from("reviews").insert([
      {
        name: reviewName,
        rating: reviewRating,
        text: reviewText
      }
    ]).select()

    setReviewLoading(false)

    if (error) {
      alert("Oops! Failed to submit review. Try again.")
      return
    }

    if (data && data[0]) {
      setReviews(prev => [data[0], ...prev])
      alert("Thank you! Your feedback has been published.")
      setReviewName("")
      setReviewRating(5)
      setReviewText("")
    }
  }

  // Handle Application Submit
  function handleApplySubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!applicantName || !applicantEmail || !applicantPhone) {
      alert("Please fill in all required fields.")
      return
    }

    setApplyLoading(true)
    setTimeout(() => {
      setApplyLoading(false)
      setApplySuccess(true)
      setApplicantName("")
      setApplicantEmail("")
      setApplicantPhone("")
      setApplicantNote("")
    }, 1200)
  }

  return (
    <div className="w-full min-h-screen bg-[#0b0705] text-[#f4ebe4] flex flex-col font-sans selection:bg-[#ea580c] selection:text-white">
      
      {/* BRAND HEADER BANNER */}
      <header className="w-full bg-[#130b08]/90 border-b border-[#ea580c]/15 sticky top-0 z-40 backdrop-blur-xl shadow-lg transition-all duration-300">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {/* Elegant logo1.jpeg integration */}
            <img 
              src="/logo1.jpeg" 
              alt="Bunty Ki Tapri Logo" 
              className="w-10 h-10 rounded-xl object-cover border border-[#ea580c]/20 shadow-md shadow-[#ea580c]/10" 
            />
            <div>
              <span className="font-black text-xl tracking-tight text-white block">
                Bunty Ki <span className="text-[#ea580c]">Tapree</span>
              </span>
              <span className="text-[10px] text-[#d6c6b8] tracking-widest uppercase block -mt-1 font-semibold">
                Est. 2024 • Gate No 02, IITBH Lane
              </span>
            </div>
          </div>

          {/* DESKTOP NAV LINKS */}
          <nav className="hidden md:flex items-center gap-1">
            {["deals", "menu", "jobs", "instagram", "reviews"].map(tab => (
              <button
                key={tab}
                onClick={() => {
                  setActiveTab(tab)
                  document.getElementById(tab)?.scrollIntoView({ behavior: "smooth", block: "start" })
                }}
                className={`px-4 py-2 rounded-xl text-sm font-semibold capitalize transition-all duration-200 cursor-pointer ${
                  activeTab === tab 
                    ? "bg-[#ea580c]/10 text-[#ea580c] border border-[#ea580c]/20" 
                    : "text-[#d6c6b8] hover:text-white hover:bg-white/5"
                }`}
              >
                {tab === "deals" ? "Today's Deals" : tab}
              </button>
            ))}
          </nav>

          {/* ADMIN ACTION */}
          <a
            href="/admin"
            className="px-3.5 py-1.5 rounded-lg border border-white/10 hover:border-[#ea580c]/30 text-xs font-semibold text-[#d6c6b8] hover:text-[#ea580c] transition-all bg-white/5"
          >
            Admin Log
          </a>
        </div>
      </header>

      {/* MOBILE HEADER NAV FOR QUICK TAB TOGGLE */}
      <div className="md:hidden sticky top-[73px] z-35 w-full bg-[#130b08]/90 backdrop-blur-md border-b border-[#ea580c]/10 overflow-x-auto whitespace-nowrap scrollbar-none py-2 px-4 flex gap-2">
        {["deals", "menu", "jobs", "instagram", "reviews"].map(tab => (
          <button
            key={tab}
            onClick={() => {
              setActiveTab(tab)
              document.getElementById(tab)?.scrollIntoView({ behavior: "smooth", block: "start" })
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold capitalize transition-all duration-200 shrink-0 ${
              activeTab === tab 
                ? "bg-[#ea580c] text-white shadow-md shadow-[#ea580c]/20" 
                : "bg-white/5 text-[#d6c6b8]"
            }`}
          >
            {tab === "deals" ? "🔥 Deals" : tab === "menu" ? "🍽️ Menu" : tab === "jobs" ? "💼 Careers" : tab === "instagram" ? "📸 Socials" : "⭐ Reviews"}
          </button>
        ))}
      </div>

      {/* MAIN CONTAINER */}
      <main className="max-w-6xl w-full mx-auto px-4 py-8 flex-grow space-y-16">

        {/* 1. TODAY'S DEALS SECTION (HOME SECTION) */}
        <section id="deals" className="scroll-mt-36">
          <div className="text-center md:text-left mb-8">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#ea580c] px-3 py-1 rounded-full bg-[#ea580c]/10 border border-[#ea580c]/20 inline-block mb-3">
              Hot Offers
            </span>
            <h2 className="text-3xl md:text-4xl font-black text-white tracking-tight">
              Today's Special Deals
            </h2>
            <p className="text-[#d6c6b8] text-sm md:text-base mt-2 max-w-xl">
              Fresh hot combinations custom made for you today at tapree-friendly prices!
            </p>
          </div>

          {initialDeals.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {initialDeals.map(deal => {
                let displayPrice = ""
                let cleanTitle = deal.title
                const priceMatch = deal.title.match(/₹\s*(\d+)/)
                if (priceMatch) {
                  displayPrice = `₹${priceMatch[1]}`
                  cleanTitle = deal.title.replace(/₹\s*\d+/, "").trim()
                }

                const dealDesc = deal.description || "Fresh hot combo containing steaming traditional tea brewed alongside our crispy street signature snacks."

                let dealImage = "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=800&q=80"
                if (cleanTitle.toLowerCase().includes("maggi")) {
                  dealImage = "https://images.unsplash.com/photo-1612927601601-6638404737ce?auto=format&fit=crop&w=800&q=80"
                }

                return (
                  <div 
                    key={deal.id} 
                    className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#1c120e] to-[#150e0b] border border-[#ea580c]/15 hover:border-[#ea580c]/40 transition-all duration-300 shadow-xl flex flex-col md:flex-row h-full hover:-translate-y-1 hover:shadow-[#ea580c]/5"
                  >
                    <div className="w-full md:w-2/5 relative h-56 md:h-auto overflow-hidden">
                      <img 
                        src={dealImage} 
                        alt={cleanTitle}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-slate-950 via-transparent to-transparent opacity-80" />
                      <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#ea580c] text-white text-[10px] font-bold uppercase tracking-widest">
                        Today Only
                      </div>
                    </div>

                    <div className="p-6 md:p-8 flex flex-col justify-between md:w-3/5">
                      <div className="space-y-3">
                        <div className="flex justify-between items-start gap-2">
                          <h3 className="text-xl font-bold text-white group-hover:text-[#ea580c] transition-colors leading-tight">
                            {cleanTitle}
                          </h3>
                          {displayPrice && (
                            <span className="shrink-0 text-xl font-black text-[#f59e0b] bg-[#f59e0b]/5 border border-[#f59e0b]/20 px-3 py-1 rounded-xl">
                              {displayPrice}
                            </span>
                          )}
                        </div>
                        <p className="text-xs md:text-sm text-[#d6c6b8] leading-relaxed font-medium">
                          {dealDesc}
                        </p>
                      </div>

                      <div className="mt-6 pt-4 border-t border-[#ea580c]/10 flex items-center justify-between text-xs text-[#d6c6b8]">
                        <span className="flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                          Freshly Cooked
                        </span>
                        <span>Available until sold out</span>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          ) : (
            <div className="text-center py-12 rounded-3xl bg-[#150e0b] border border-dashed border-[#ea580c]/15">
              <span className="text-4xl block mb-3">🔥</span>
              <p className="text-[#d6c6b8] text-sm">No special deals registered for today. Normal menu prices apply!</p>
            </div>
          )}
        </section>

        {/* 2. MENU PAGE SECTION (OPTIMIZED: NO LONG MESSY LISTS) */}
        <section id="menu" className="scroll-mt-36">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#ea580c] px-3 py-1 rounded-full bg-[#ea580c]/10 border border-[#ea580c]/20 inline-block mb-3">
                Full Selection
              </span>
              <h2 className="text-3xl md:text-4xl font-black text-white tracking-tight">
                Our Signature Menu
              </h2>
              <p className="text-[#d6c6b8] text-sm mt-2 max-w-xl">
                Select a category tag below to view only those items. No clutter, strictly organized!
              </p>
            </div>

            {/* Live Search Input */}
            <div className="w-full md:w-72 shrink-0">
              <input
                type="text"
                placeholder="🔍 Search items across menu..."
                value={menuSearch}
                onChange={(e) => setMenuSearch(e.target.value)}
                className="w-full px-4 py-2.5 text-sm bg-[#150e0b] border border-[#ea580c]/15 rounded-xl text-white placeholder-slate-600 focus:outline-none focus:border-[#ea580c]/50 transition-colors"
              />
            </div>
          </div>

          {/* Category Filter Tags (Excluded "All" to strictly show one category at a time) */}
          <div className="flex items-center gap-2 overflow-x-auto whitespace-nowrap scrollbar-none pb-4 mb-6">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => {
                  setSelectedCategory(cat)
                  setMenuSearch("") // Clear search when switching tabs to avoid confusion
                }}
                className={`px-4.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  selectedCategory === cat && !menuSearch
                    ? "bg-[#ea580c] text-white shadow-md shadow-[#ea580c]/10"
                    : "bg-[#150e0b] hover:bg-white/5 border border-white/5 text-[#d6c6b8] hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Menu Items Showcase */}
          {filteredMenu.length > 0 ? (
            <div>
              {menuSearch ? (
                /* SEARCH RESULTS */
                <div className="space-y-6">
                  <h3 className="text-base font-bold text-slate-400 flex items-center gap-2">
                    <span>🔍</span> Search Results for "{menuSearch}" ({filteredMenu.length} items found)
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredMenu.map(item => (
                      <MenuItemCard key={item.id} item={item} />
                    ))}
                  </div>
                </div>
              ) : (
                /* FOCUSED SINGLE CATEGORY VIEW (CLEAN, DECEDENT, DECENT LOOKING) */
                <div className="space-y-6">
                  <h3 className="text-xl font-extrabold text-white flex items-center gap-2">
                    <span className="w-2.5 h-6 rounded bg-[#ea580c]" />
                    {selectedCategory}
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredMenu.map(item => (
                      <MenuItemCard key={item.id} item={item} />
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="text-center py-16 rounded-2xl bg-[#150e0b] border border-dashed border-[#ea580c]/15">
              <span className="text-3xl block mb-2">🍽️</span>
              <p className="text-[#d6c6b8] text-sm">No items found matching search parameters.</p>
            </div>
          )}
        </section>

        {/* 3. JOB PORTAL SECTION */}
        <section id="jobs" className="scroll-mt-36">
          <div className="text-center md:text-left mb-8">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#ea580c] px-3 py-1 rounded-full bg-[#ea580c]/10 border border-[#ea580c]/20 inline-block mb-3">
              We Are Hiring
            </span>
            <h2 className="text-3xl md:text-4xl font-black text-white tracking-tight">
              Job Portal & Careers
            </h2>
            <p className="text-[#d6c6b8] text-sm md:text-base mt-2 max-w-xl">
              Love local food and community service? Join Bunty Ki Tapree team and grow with us!
            </p>
          </div>

          {initialJobs.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {initialJobs.map(job => {
                const isHiring = job.role && job.company_name
                if (!isHiring) return null

                const details = getJobDetails(job.role)

                return (
                  <div 
                    key={job.id} 
                    className="p-6 rounded-2xl bg-[#150e0b] border border-[#ea580c]/10 hover:border-[#ea580c]/35 transition-all duration-300 shadow-xl flex flex-col justify-between"
                  >
                    <div className="space-y-4">
                      <div className="flex justify-between items-start gap-4">
                        <div>
                          <h3 className="text-lg font-bold text-white tracking-tight leading-snug">
                            {job.role}
                          </h3>
                          <span className="text-xs text-[#ea580c] font-semibold">
                            {job.company_name}
                          </span>
                        </div>
                        <span className="px-2 py-0.5 rounded-lg text-[9px] font-black uppercase tracking-wider bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                          Active Hiring
                        </span>
                      </div>

                      <p className="text-xs text-[#d6c6b8] leading-relaxed">
                        {details.description}
                      </p>

                      <div className="space-y-1.5 pt-2">
                        <span className="text-[10px] uppercase font-bold text-white/60 tracking-wider">Requirements:</span>
                        <ul className="space-y-1">
                          {details.requirements.map((req, idx) => (
                            <li key={idx} className="text-xs text-[#d6c6b8] flex items-start gap-2 leading-relaxed">
                              <span className="text-[#ea580c] mt-0.5 font-bold">•</span>
                              <span>{req}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="mt-6 pt-4 border-t border-[#ea580c]/5">
                      <button
                        onClick={() => {
                          if (job.apply_link && job.apply_link.startsWith("http")) {
                            window.open(job.apply_link, "_blank")
                          } else {
                            setSelectedJobForApply(job)
                            setApplySuccess(false)
                          }
                        }}
                        className="w-full py-2 bg-[#ea580c]/10 hover:bg-[#ea580c] border border-[#ea580c]/20 hover:border-transparent text-[#ea580c] hover:text-slate-950 text-xs font-extrabold rounded-xl transition-all active:scale-[0.98] cursor-pointer"
                      >
                        Apply for Role →
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>
          ) : (
            <div className="text-center py-12 rounded-3xl bg-[#150e0b] border border-dashed border-[#ea580c]/15">
              <span className="text-4xl block mb-3">💼</span>
              <p className="text-[#d6c6b8] text-sm">No open job vacancies at the moment. Check back later!</p>
            </div>
          )}
        </section>

        {/* 4. INSTAGRAM CONNECT & FOUNDERS SECTION */}
        <section id="instagram" className="scroll-mt-36 space-y-10">
          
          {/* INSTAGRAM BANNER */}
          <div className="relative p-6 md:p-10 rounded-3xl overflow-hidden bg-gradient-to-br from-[#1c120e] to-[#130b08] border border-[#ea580c]/15 shadow-2xl">
            <div className="absolute inset-0 bg-radial-gradient from-[#ea580c]/5 via-transparent to-transparent pointer-events-none" />
            
            <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
              
              {/* Left Column: Social follow CTA */}
              <div className="text-center lg:text-left space-y-5 lg:max-w-sm">
                <div className="flex flex-col items-center lg:items-start gap-3">
                  <span className="px-3.5 py-1 rounded-full bg-gradient-to-r from-purple-500/20 via-pink-500/20 to-orange-500/20 border border-pink-500/30 text-xs text-pink-400 font-bold uppercase tracking-widest inline-flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-pink-500 animate-pulse" />
                    Connect Social
                  </span>
                  <h2 className="text-3xl font-black text-white tracking-tight leading-tight">
                    Follow Our Vibe On Instagram
                  </h2>
                </div>

                <p className="text-xs text-[#d6c6b8] leading-relaxed">
                  Join our social circle! Get daily tea specials behind-the-scenes, interactive customer polls, and localized snack highlights at **@buntystapri**.
                </p>

                <div className="pt-2">
                  <a
                    href="https://instagram.com/buntystapri"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#ea580c] to-pink-600 hover:from-[#f97316] hover:to-pink-500 text-white font-extrabold rounded-xl transition-all shadow-lg shadow-pink-600/10 active:scale-[0.98] text-sm"
                  >
                    <span>Visit @buntystapri</span>
                    <span className="text-base">📸</span>
                  </a>
                </div>
              </div>

              {/* Right Column: High-loading grid simulation (Including logo1.jpeg as interactive element) */}
              <div className="w-full lg:max-w-lg shrink-0">
                <div className="grid grid-cols-3 gap-2">
                  {INSTAGRAM_POSTS.map(post => (
                    <div 
                      key={post.id} 
                      className="group relative aspect-square rounded-xl overflow-hidden border border-white/5 cursor-pointer bg-slate-950 shadow-md"
                    >
                      <img 
                        src={post.imageUrl} 
                        alt={post.caption}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        loading="lazy"
                      />
                      
                      {/* Social Hover Overlay */}
                      <div className="absolute inset-0 bg-black/75 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex flex-col justify-center items-center text-white text-xs gap-1.5 p-3 text-center">
                        <span className="font-extrabold text-[10px] leading-relaxed block overflow-hidden line-clamp-3">
                          {post.caption}
                        </span>
                        <div className="flex items-center gap-3 mt-2 font-bold text-pink-400">
                          <span>❤️ {post.likes}</span>
                          <span>💬 {post.comments}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>

          {/* MEET THE FOUNDERS ROW (NEW INTERACTIVE SHOWCASE) */}
          <div className="p-8 rounded-3xl bg-[#150e0b] border border-[#ea580c]/10 shadow-xl space-y-6">
            <div className="text-center md:text-left space-y-2">
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#ea580c]">
                Behind the Scenes
              </span>
              <h3 className="text-2xl font-black text-white tracking-tight">
                Meet the Founders
              </h3>
              <p className="text-[#d6c6b8] text-xs">
                The passion and hospitality vision that fuels Bunty Ki Tapree every single day.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Pranav Barde */}
              <div className="flex items-center gap-4 p-4 rounded-2xl bg-[#0b0705] border border-white/5 hover:border-[#ea580c]/15 transition-all">
                <img 
                  src="/pranav.jpeg" 
                  alt="Pranav Barde" 
                  className="w-16 h-16 md:w-20 md:h-20 rounded-full object-cover border border-[#ea580c]/25 shadow-md shadow-[#ea580c]/10" 
                />
                <div className="space-y-1">
                  <h4 className="font-bold text-white text-base">Pranav Barde</h4>
                  <p className="text-[10px] text-[#ea580c] font-black uppercase tracking-wider">Co-Founder & Operations Chief</p>
                  <p className="text-xs text-[#d6c6b8] italic">
                    "Bringing authentic street flavors and unmatched energetic vibes to the IITBH Lane family."
                  </p>
                </div>
              </div>

              {/* Sindhuri */}
              <div className="flex items-center gap-4 p-4 rounded-2xl bg-[#0b0705] border border-white/5 hover:border-[#ea580c]/15 transition-all">
                <img 
                  src="/sindhuri.jpeg" 
                  alt="Sindhuri" 
                  className="w-16 h-16 md:w-20 md:h-20 rounded-full object-cover border border-[#ea580c]/25 shadow-md shadow-[#ea580c]/10" 
                />
                <div className="space-y-1">
                  <h4 className="font-bold text-white text-base">Sindhuri</h4>
                  <p className="text-[10px] text-[#ea580c] font-black uppercase tracking-wider">Co-Founder & Culinary Director</p>
                  <p className="text-xs text-[#d6c6b8] italic">
                    "Perfecting the secret ginger-cardamom chai blend and creating snacking combos that feel like home."
                  </p>
                </div>
              </div>
            </div>
          </div>

        </section>

        {/* 5. REVIEWS PAGE SECTION */}
        <section id="reviews" className="scroll-mt-36 grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column: Form to submit reviews */}
          <div className="lg:col-span-1">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#ea580c] px-3 py-1 rounded-full bg-[#ea580c]/10 border border-[#ea580c]/20 inline-block mb-3">
              Share Love
            </span>
            <h2 className="text-3xl font-black text-white tracking-tight mb-2">
              Customer Reviews
            </h2>
            <p className="text-[#d6c6b8] text-xs md:text-sm mb-6 leading-relaxed">
              We brew every cup with care. Had a visit? Share your cutting chai feedback with our local community!
            </p>

            <form onSubmit={handleSubmitReview} className="p-5 rounded-2xl bg-[#150e0b] border border-[#ea580c]/15 shadow-xl space-y-4">
              <h3 className="text-sm font-bold text-white flex items-center gap-1.5">
                <span>✍️</span> Submit Feedback
              </h3>

              <div className="space-y-3">
                {/* NAME */}
                <div>
                  <input
                    placeholder="Your Name"
                    value={reviewName}
                    onChange={(e) => setReviewName(e.target.value)}
                    className="w-full px-4 py-2.5 text-xs bg-[#0b0705] border border-[#ea580c]/15 rounded-xl text-white placeholder-slate-600 focus:outline-none focus:border-[#ea580c]/50 transition-colors"
                    required
                  />
                </div>

                {/* RATING */}
                <div>
                  <select
                    value={reviewRating}
                    onChange={(e) => setReviewRating(Number(e.target.value))}
                    className="w-full px-4 py-2.5 text-xs bg-[#0b0705] border border-[#ea580c]/15 rounded-xl text-white focus:outline-none focus:border-[#ea580c]/50 transition-colors appearance-none cursor-pointer"
                  >
                    <option value={5} className="bg-[#150e0b] text-white">⭐⭐⭐⭐⭐ (5 Stars)</option>
                    <option value={4} className="bg-[#150e0b] text-white">⭐⭐⭐⭐ (4 Stars)</option>
                    <option value={3} className="bg-[#150e0b] text-white">⭐⭐⭐ (3 Stars)</option>
                    <option value={2} className="bg-[#150e0b] text-white">⭐⭐ (2 Stars)</option>
                    <option value={1} className="bg-[#150e0b] text-white">⭐ (1 Star)</option>
                  </select>
                </div>

                {/* TEXT */}
                <div>
                  <textarea
                    placeholder="Write your review comments..."
                    value={reviewText}
                    onChange={(e) => setReviewText(e.target.value)}
                    rows={3}
                    className="w-full px-4 py-2.5 text-xs bg-[#0b0705] border border-[#ea580c]/15 rounded-xl text-white placeholder-slate-600 focus:outline-none focus:border-[#ea580c]/50 transition-colors resize-none"
                    required
                  />
                </div>

                {/* BUTTON */}
                <button
                  type="submit"
                  disabled={reviewLoading}
                  className="w-full py-2.5 bg-gradient-to-r from-[#ea580c] to-[#f59e0b] hover:from-[#f97316] hover:to-[#fbbf24] text-slate-950 font-black text-xs rounded-xl transition-all shadow-lg active:scale-[0.98] disabled:opacity-60 disabled:pointer-events-none cursor-pointer"
                >
                  {reviewLoading ? "Publishing..." : "Publish Review"}
                </button>
              </div>
            </form>
          </div>

          {/* Right Column: Reviews feeds display */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <span>🌟</span> Testimonials Feed
            </h3>
            
            <div className="space-y-4 max-h-[460px] overflow-y-auto pr-2">
              {reviews.length > 0 ? (
                reviews.map(review => {
                  const stars = review.rating || 5
                  const name = review.name || "Anonymous Guest"
                  return (
                    <div 
                      key={review.id} 
                      className="p-5 rounded-2xl bg-[#150e0b]/80 border border-[#ea580c]/10 hover:border-[#ea580c]/25 transition-colors shadow-md"
                    >
                      <div className="flex justify-between items-center mb-3">
                        <span className="font-bold text-white text-sm">{name}</span>
                        <span className="text-[#f59e0b] text-[10px] tracking-tighter">
                          {"★".repeat(stars)}
                          {"☆".repeat(5 - stars)}
                        </span>
                      </div>
                      <p className="text-[#d6c6b8] text-xs italic leading-relaxed">
                        “{review.text.replace(/[“”"']/g, "")}”
                      </p>
                    </div>
                  )
                })
              ) : (
                <div className="text-center py-12 rounded-2xl bg-[#150e0b]/50 border border-dashed border-[#ea580c]/15">
                  <p className="text-slate-500 text-xs">No reviews submitted yet. Be the first!</p>
                </div>
              )}
            </div>
          </div>
        </section>

      </main>

      {/* JOBS APPLY INLINE MODAL */}
      {selectedJobForApply && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 z-50 animate-fadeIn">
          <div className="w-full max-w-lg bg-[#150e0b] border border-[#ea580c]/20 p-6 md:p-8 rounded-3xl shadow-2xl relative space-y-6">
            
            <button 
              onClick={() => {
                setSelectedJobForApply(null)
                setApplySuccess(false)
              }}
              className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors text-xl font-bold cursor-pointer"
            >
              ✕
            </button>

            {!applySuccess ? (
              <form onSubmit={handleApplySubmit} className="space-y-4">
                <div className="space-y-1">
                  <span className="text-[10px] text-[#ea580c] font-black uppercase tracking-wider block">Job Application Form</span>
                  <h3 className="text-xl font-bold text-white">Apply for {selectedJobForApply.role}</h3>
                  <p className="text-xs text-[#d6c6b8]">Submitting for {selectedJobForApply.company_name}</p>
                </div>

                <div className="space-y-3 pt-2">
                  <div>
                    <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Full Name *</label>
                    <input
                      type="text"
                      required
                      value={applicantName}
                      onChange={(e) => setApplicantName(e.target.value)}
                      placeholder="Enter your name"
                      className="w-full px-4 py-2.5 text-xs bg-[#0b0705] border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#ea580c]/50 transition-colors"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Email Address *</label>
                      <input
                        type="email"
                        required
                        value={applicantEmail}
                        onChange={(e) => setApplicantEmail(e.target.value)}
                        placeholder="email@example.com"
                        className="w-full px-4 py-2.5 text-xs bg-[#0b0705] border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#ea580c]/50 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Phone Number *</label>
                      <input
                        type="tel"
                        required
                        value={applicantPhone}
                        onChange={(e) => setApplicantPhone(e.target.value)}
                        placeholder="e.g. +91 9876543210"
                        className="w-full px-4 py-2.5 text-xs bg-[#0b0705] border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#ea580c]/50 transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Cover Note / Why join us? (Optional)</label>
                    <textarea
                      rows={3}
                      value={applicantNote}
                      onChange={(e) => setApplicantNote(e.target.value)}
                      placeholder="Write a few lines about your interest..."
                      className="w-full px-4 py-2.5 text-xs bg-[#0b0705] border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#ea580c]/50 transition-colors resize-none"
                    />
                  </div>
                </div>

                <div className="pt-4 flex gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedJobForApply(null)}
                    className="w-1/2 py-2.5 bg-white/5 hover:bg-white/10 text-[#d6c6b8] hover:text-white font-bold text-xs rounded-xl border border-white/10 transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={applyLoading}
                    className="w-1/2 py-2.5 bg-[#ea580c] hover:bg-[#f97316] text-slate-950 font-black text-xs rounded-xl transition-all disabled:opacity-60 cursor-pointer"
                  >
                    {applyLoading ? "Submitting..." : "Submit Application"}
                  </button>
                </div>
              </form>
            ) : (
              <div className="text-center py-6 space-y-4">
                <div className="w-14 h-14 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 text-3xl mx-auto">
                  ✓
                </div>
                <div className="space-y-2">
                  <h4 className="text-xl font-bold text-white">Application Received!</h4>
                  <p className="text-xs text-[#d6c6b8] leading-relaxed px-4">
                    Your details have been registered successfully. The hiring team for **{selectedJobForApply.company_name}** will contact you shortly if your profile matches the requirements.
                  </p>
                </div>
                <button
                  onClick={() => setSelectedJobForApply(null)}
                  className="px-6 py-2.5 bg-white/5 hover:bg-white/10 text-white border border-white/10 text-xs font-bold rounded-xl transition-colors cursor-pointer"
                >
                  Close Window
                </button>
              </div>
            )}

          </div>
        </div>
      )}

      {/* BRAND FOOTER */}
      <footer className="w-full bg-[#130b08] border-t border-[#ea580c]/10 py-10 mt-20 text-xs text-[#d6c6b8]">
        <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left flex items-center gap-3">
            <img src="/logo1.jpeg" alt="Logo" className="w-8 h-8 rounded-lg object-cover border border-[#ea580c]/25" />
            <div>
              <span className="font-black text-base text-white block">Bunty Ki Tapree</span>
              <span className="text-[9px] text-slate-500 block">Fresh hot tea • Snacking combos • Local vibe community hubs</span>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-6 font-semibold">
            <a href="#deals" className="hover:text-[#ea580c] transition-colors">Deals</a>
            <a href="#menu" className="hover:text-[#ea580c] transition-colors">Menu</a>
            <a href="#jobs" className="hover:text-[#ea580c] transition-colors">Careers</a>
            <a href="#instagram" className="hover:text-[#ea580c] transition-colors">Instagram</a>
            <a href="#reviews" className="hover:text-[#ea580c] transition-colors">Reviews</a>
            <a href="/login" className="hover:text-[#ea580c] transition-colors">Admin Log</a>
          </div>

          <p className="text-[10px] text-slate-500">
            © {new Date().getFullYear()} Bunty Ki Tapree. All rights reserved.
          </p>
        </div>
      </footer>

    </div>
  )
}

/* ---------------- SINGLE MENU ITEM CARD COMPONENT ---------------- */

function MenuItemCard({ item }: { item: MenuItem }) {
  const imgUrl = item.image || CATEGORY_IMAGES[item.category] || DEFAULT_FOOD_IMAGE
  const desc = getItemDescription(item.name, item.category)

  return (
    <div className="group rounded-2xl bg-[#150e0b]/80 border border-[#ea580c]/10 hover:border-[#ea580c]/35 transition-all duration-300 overflow-hidden shadow-lg hover:shadow-[#ea580c]/5 flex flex-col">
      {/* Food Photo */}
      <div className="relative h-44 w-full overflow-hidden bg-slate-950">
        <img 
          src={imgUrl} 
          alt={item.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-60" />
        <span className="absolute bottom-3 left-3 text-[10px] uppercase font-bold tracking-widest px-2 py-0.5 rounded bg-black/75 border border-white/10 text-white/90">
          {item.category}
        </span>
      </div>

      {/* Content */}
      <div className="p-5 flex-grow flex flex-col justify-between space-y-4">
        <div className="space-y-2">
          <div className="flex justify-between items-start gap-2">
            <h4 className="font-bold text-white text-base tracking-tight group-hover:text-[#ea580c] transition-colors">
              {item.name}
            </h4>
            <span className="text-sm font-extrabold text-[#f59e0b] whitespace-nowrap bg-[#f59e0b]/5 px-2.5 py-0.5 rounded-lg border border-[#f59e0b]/15">
              ₹{item.price}
            </span>
          </div>
          <p className="text-xs text-[#d6c6b8] leading-relaxed font-medium">
            {desc}
          </p>
        </div>

        <div className="text-[10px] text-slate-500 font-semibold tracking-wider uppercase pt-2 border-t border-[#ea580c]/5 flex justify-between items-center">
          <span>Taste: Local Favourite</span>
          <span className="text-emerald-500 flex items-center gap-1 font-bold">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            Prepared fresh
          </span>
        </div>
      </div>
    </div>
  )
}
