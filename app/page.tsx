"use client"

import { useEffect, useState, useMemo, useRef } from "react"
import { motion, useScroll, useTransform, useSpring } from "motion/react"
import { ProductCard } from "@/components/product-card"
import { HomeCarousel } from "@/components/home-carousel"
import WhyChoose from "@/components/why-choose"
import Testimonials from "@/components/testimonials"
import { getCachedSync, fetchWithCache, invalidateCache } from "@/lib/cacheClient"
import { ChevronDown, Sparkles, Leaf, ShieldCheck, Sprout, Sun, CheckCircle2, ArrowRight } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"

interface Product {
  _id: string
  name: string
  price: number
  discountPrice?: number
  image: string
  company: { _id: string; name: string; slug: string }
}

interface Company {
  _id: string
  name: string
  slug: string
  carouselImages?: Array<{ _id: string; url: string; title?: string; description?: string }>
}

interface Review {
  id: string
  productName: string
  productImage: string
  productId: string
  customerName: string
  rating: number
  comment: string
  company: string
}

/* =========================
   Cache configuration
   ========================= */
const COMPANIES_KEY = "home:companies:all"
const SUGGESTED_PRODUCTS_KEY = "home:products:suggested:8"
const ALL_PRODUCTS_KEY = "home:products:all:100"
const REVIEWS_KEY = "home:reviews:all"

const TTL = 1000 * 60 * 5 // 5 minutes: stale-after
const MAX_AGE = 1000 * 60 * 60 * 24 // 24 hours: eviction threshold

/* =========================
   API fetchers
   ========================= */

async function fetchCompaniesAPI(): Promise<Company[]> {
  const res = await fetch("/api/companies", { cache: "no-store" })
  if (!res.ok) throw new Error("Failed to fetch companies")
  const json = await res.json()
  if (Array.isArray(json)) return json
  if (Array.isArray(json?.data)) return json.data
  return []
}

async function fetchSuggestedProductsAPI(): Promise<Product[]> {
  const res = await fetch("/api/products?limit=8", { cache: "no-store" })
  if (!res.ok) throw new Error("Failed to fetch suggested products")
  const json = await res.json()
  if (Array.isArray(json)) return json
  if (Array.isArray(json?.products)) return json.products
  if (Array.isArray(json?.data)) return json.data
  return []
}

async function fetchAllProductsAPI(): Promise<Product[]> {
  const res = await fetch("/api/products?limit=100", { cache: "no-store" })
  if (!res.ok) throw new Error("Failed to fetch all products")
  const json = await res.json()
  if (Array.isArray(json)) return json
  if (Array.isArray(json?.products)) return json.products
  if (Array.isArray(json?.data)) return json.data
  return []
}

async function fetchReviewsAPI(): Promise<Review[]> {
  const res = await fetch("/api/products/reviews/all", { cache: "no-store" })
  if (!res.ok) throw new Error("Failed to fetch reviews")
  const json = await res.json()
  const raw = Array.isArray(json) ? json : json?.reviews ?? json?.data ?? []
  if (!Array.isArray(raw)) return []
  return raw.slice(0, 20).map((r: any) => ({
    id: r.id || r._id || `${Math.random()}`,
    productName: r.productName || r.product?.name || "Product",
    productImage: r.productImage || r.product?.image || "/placeholder.jpg",
    productId: r.productId || r.product?._id || "",
    customerName: r.userName || r.customerName || r.name || "Anonymous",
    rating: typeof r.rating === "number" ? r.rating : 5,
    comment: r.comment || r.review || "",
    company: r.company || r.brand || "sshaldi",
  }))
}

/* =========================
   Public cache invalidation
   ========================= */
export function invalidateHomeCaches() {
  invalidateCache(COMPANIES_KEY)
  invalidateCache(SUGGESTED_PRODUCTS_KEY)
  invalidateCache(ALL_PRODUCTS_KEY)
  invalidateCache(REVIEWS_KEY)
}

/* =========================
   Home component (uses caches)
   ========================= */

export default function Home() {
  const router = useRouter()
  // Only read sync cache on client — avoid running getCachedSync during SSR
  const initialCompanies = useMemo(
    () => (typeof window === "undefined" ? [] : getCachedSync<Company[]>(COMPANIES_KEY, MAX_AGE) ?? []),
    []
  )
  const initialSuggestedProducts = useMemo(
    () => (typeof window === "undefined" ? [] : getCachedSync<Product[]>(SUGGESTED_PRODUCTS_KEY, MAX_AGE) ?? []),
    []
  )
  const initialAllProducts = useMemo(
    () => (typeof window === "undefined" ? [] : getCachedSync<Product[]>(ALL_PRODUCTS_KEY, MAX_AGE) ?? []),
    []
  )
  const initialReviews = useMemo(
    () => (typeof window === "undefined" ? [] : getCachedSync<Review[]>(REVIEWS_KEY, MAX_AGE) ?? []),
    []
  )

  // State
  const [suggestedProducts, setSuggestedProducts] = useState<Product[]>(initialSuggestedProducts)
  const [allProducts, setAllProducts] = useState<Product[]>(initialAllProducts)
  const [companies, setCompanies] = useState<Company[]>(initialCompanies)
  const [loading, setLoading] = useState(initialAllProducts.length === 0)
  const [reviews, setReviews] = useState<Review[]>(initialReviews)
  const [showTopButton, setShowTopButton] = useState(false)

  // WhatsApp menu state
  const [waMenuOpen, setWaMenuOpen] = useState(false)
  const waMenuRef = useRef<HTMLDivElement | null>(null)
  const waButtonRef = useRef<HTMLButtonElement | null>(null)

  // Parallax video ref and transforms
  const videoRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: videoRef,
    offset: ["start start", "end start"]
  })

  const videoY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"])
  const videoScale = useTransform(scrollYProgress, [0, 1], [1.1, 1])
  const textY = useTransform(scrollYProgress, [0, 0.5], [0, 50])
  const textOpacity = useTransform(scrollYProgress, [0, 0.4], [1, 0])

  // Client mount guard to ensure SSR and first client render match
  const [isClient, setIsClient] = useState(false)
  useEffect(() => {
    setIsClient(true)
  }, [])

  // Dummy reviews data (fallback)
  const dummyReviews: Review[] = [
    {
      id: "1",
      productName: "Product Name",
      productImage: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=500&h=500&fit=crop",
      productId: "",
      customerName: "mihir",
      rating: 5,
      comment: "afgbaerbh",
      company: "sshaldi",
    },
  ]

  // Fetch companies
  useEffect(() => {
    let mounted = true
    const loadCompanies = async () => {
      try {
        const data = await fetchWithCache<Company[]>(
          COMPANIES_KEY,
          fetchCompaniesAPI,
          { ttlMs: TTL, maxAgeMs: MAX_AGE, backgroundRefresh: true, persistToStorage: true }
        )
        if (!mounted) return
        setCompanies(data)
      } catch (err) {
        console.error("Error fetching companies:", err)
      }
    }
    loadCompanies()
    return () => {
      mounted = false
    }
  }, [])

  // Fetch suggested products
  useEffect(() => {
    let mounted = true
    const loadSuggested = async () => {
      try {
        const data = await fetchWithCache<Product[]>(
          SUGGESTED_PRODUCTS_KEY,
          fetchSuggestedProductsAPI,
          { ttlMs: TTL, maxAgeMs: MAX_AGE, backgroundRefresh: true, persistToStorage: true }
        )
        if (!mounted) return
        // Sort to show sshaldi products first
        data.sort((a, b) => {
          const aIssshaldi = a.company.name.toLowerCase() === 'sshaldi'
          const bIssshaldi = b.company.name.toLowerCase() === 'sshaldi'
          if (aIssshaldi && !bIssshaldi) return -1
          if (!aIssshaldi && bIssshaldi) return 1
          return 0
        })
        setSuggestedProducts(data)
      } catch (err) {
        console.error("Error fetching suggested products:", err)
      }
    }
    loadSuggested()
    return () => {
      mounted = false
    }
  }, [])

  // Fetch all products
  useEffect(() => {
    let mounted = true
    const loadAllProducts = async () => {
      setLoading(true)
      try {
        const data = await fetchWithCache<Product[]>(
          ALL_PRODUCTS_KEY,
          fetchAllProductsAPI,
          { ttlMs: TTL, maxAgeMs: MAX_AGE, backgroundRefresh: true, persistToStorage: true }
        )
        if (!mounted) return
        // Sort to show sshaldi products first
        data.sort((a, b) => {
          const aIssshaldi = a.company.name.toLowerCase() === 'sshaldi'
          const bIssshaldi = b.company.name.toLowerCase() === 'sshaldi'
          if (aIssshaldi && !bIssshaldi) return -1
          if (!aIssshaldi && bIssshaldi) return 1
          return 0
        })
        setAllProducts(data)
      } catch (err) {
        console.error("Error fetching all products:", err)
      } finally {
        if (!mounted) return
        setLoading(false)
      }
    }
    loadAllProducts()
    return () => {
      mounted = false
    }
  }, [])

  // Fetch reviews
  useEffect(() => {
    let mounted = true
    const loadReviews = async () => {
      try {
        const data = await fetchWithCache<Review[]>(
          REVIEWS_KEY,
          fetchReviewsAPI,
          { ttlMs: TTL, maxAgeMs: MAX_AGE, backgroundRefresh: true, persistToStorage: true }
        )
        if (!mounted) return
        if (Array.isArray(data) && data.length > 0) setReviews(data)
        else setReviews(dummyReviews)
      } catch (err) {
        console.error("Error fetching reviews:", err)
        setReviews(dummyReviews)
      }
    }
    loadReviews()
    return () => {
      mounted = false
    }
  }, [])

  // Show top button when user scrolls down
  useEffect(() => {
    const onScroll = () => {
      setShowTopButton(window.scrollY > 300)
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  // WhatsApp numbers
  const PRIMARY_WA = "9967417486"
  const SECONDARY_WA = "9967417486"

  // Build wa.me link (no message by default, but easy to add)
  const buildWaLink = (number: string, message?: string) => {
    const base = `https://wa.me/${number}`
    if (!message) return base
    return `${base}?text=${encodeURIComponent(message)}`
  }

  // WhatsApp menu behavior: close on outside click or ESC
  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      const target = e.target as Node
      if (!waMenuRef.current) return
      if (waButtonRef.current && waButtonRef.current.contains(target)) return
      if (!waMenuRef.current.contains(target)) {
        setWaMenuOpen(false)
      }
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setWaMenuOpen(false)
    }
    document.addEventListener("mousedown", onDocClick)
    document.addEventListener("touchstart", onDocClick)
    document.addEventListener("keydown", onKey)
    return () => {
      document.removeEventListener("mousedown", onDocClick)
      document.removeEventListener("touchstart", onDocClick)
      document.removeEventListener("keydown", onKey)
    }
  }, [])

  const openWaFor = (number: string) => {
    const url = buildWaLink(number)
    window.open(url, "_blank", "noopener,noreferrer")
    setWaMenuOpen(false)
  }

  return (
    <main className="min-h-screen bg-stone-50 relative overflow-x-hidden selection:bg-amber-200 selection:text-amber-900">

      {/* 1. HERO CAROUSEL */}
      <section className="relative w-full hidden lg:block">
        <HomeCarousel />
      </section>

      {/* 2. THE GOLDEN SPICE (Video 1) - WITH PARALLAX */}
      <section ref={videoRef} className="relative h-[80vh] md:h-screen overflow-hidden bg-amber-950 flex items-center justify-center">
        <motion.div
          className="absolute inset-0 z-0"
          style={{ y: videoY, scale: videoScale }}
        >
          <video
            autoPlay
            muted
            loop
            playsInline
            className="object-cover w-full h-full opacity-80"
          >
            <source src="/Turmeric-haldi-1.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-b from-amber-950/60 via-amber-900/40 to-amber-950/90 mix-blend-multiply" />
          <div className="absolute inset-0 bg-black/20" />
        </motion.div>

        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.div
            style={{ y: textY, opacity: textOpacity }}
            className="max-w-4xl mx-auto"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex items-center justify-center gap-3 text-amber-300 mb-4 md:mb-6"
            >
              <div className="h-[1px] w-8 md:w-12 bg-amber-300/50" />
              <Sun className="w-4 h-4 md:w-5 md:h-5" />
              <span className="text-xs md:text-sm font-bold uppercase tracking-[0.3em]">The Golden Spice</span>
              <div className="h-[1px] w-8 md:w-12 bg-amber-300/50" />
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-3xl sm:text-4xl md:text-7xl lg:text-8xl font-bold text-white mb-6 md:mb-8 leading-tight tracking-tight"
            >
              Nature's Most <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-200 animate-gradient-x">
                Potent Healer
              </span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="text-amber-100/90 text-sm sm:text-base md:text-2xl mb-8 md:mb-12 leading-relaxed font-light max-w-2xl mx-auto px-4"
            >
              For centuries, turmeric has been revered not just as a spice, but as a sacred remedy.
              We bring you this ancient wisdom in its purest, most effective form.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="flex flex-wrap justify-center gap-3 md:gap-6"
            >
              <div className="px-5 py-3 md:px-8 md:py-4 rounded-full bg-white/5 backdrop-blur-xl border border-white/10 text-white flex items-center gap-2 md:gap-3 hover:bg-white/10 transition-colors duration-300 group cursor-default">
                <div className="p-1.5 md:p-2 rounded-full bg-amber-500/20 group-hover:bg-amber-500/30 transition-colors">
                  <ShieldCheck className="w-4 h-4 md:w-5 md:h-5 text-amber-300" />
                </div>
                <span className="text-sm md:text-base font-medium tracking-wide">Immunity Boosting</span>
              </div>
              <div className="px-5 py-3 md:px-8 md:py-4 rounded-full bg-white/5 backdrop-blur-xl border border-white/10 text-white flex items-center gap-2 md:gap-3 hover:bg-white/10 transition-colors duration-300 group cursor-default">
                <div className="p-1.5 md:p-2 rounded-full bg-amber-500/20 group-hover:bg-amber-500/30 transition-colors">
                  <Sparkles className="w-4 h-4 md:w-5 md:h-5 text-amber-300" />
                </div>
                <span className="text-sm md:text-base font-medium tracking-wide">Natural Radiance</span>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50 flex flex-col items-center gap-2"
        >
          <span className="text-xs uppercase tracking-widest">Scroll</span>
          <ChevronDown className="w-5 h-5 animate-bounce" />
        </motion.div>
      </section>

      {/* 3. AUTHENTICITY STORY (Video 2) */}
      <section className="py-32 bg-stone-50 relative overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            {/* Video Card with Glassmorphism */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="relative order-2 lg:order-1"
            >
              <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl shadow-amber-900/20 border-[8px] border-white aspect-[4/5] md:aspect-square lg:aspect-[4/5]">
                <video
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="object-cover w-full h-full scale-105 hover:scale-100 transition-transform duration-1000"
                >
                  <source src="/Turmeric-haldi-2.mp4" type="video/mp4" />
                </video>

                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

                {/* Floating Badge */}
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="absolute bottom-8 left-8 right-8 bg-white/95 backdrop-blur-xl p-6 rounded-3xl shadow-lg border border-white/50"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-amber-100 bg-transparent flex items-center justify-center text-amber-600 shadow-inner">
                      <Leaf className="w-7 h-7" />
                    </div>
                    <div>
                      <p className="font-bold text-gray-900 text-lg">100% Organic Sourcing</p>
                      <p className="text-sm text-gray-500">Directly from certified farms to your doorstep</p>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Decorative elements */}
              <div className="absolute -top-12 -left-12 w-72 h-72 bg-amber-300/20 rounded-full blur-3xl -z-10 mix-blend-multiply" />
              <div className="absolute -bottom-12 -right-12 w-72 h-72 bg-yellow-300/20 rounded-full blur-3xl -z-10 mix-blend-multiply" />
            </motion.div>

            {/* Content */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="order-1 lg:order-2"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-100 text-amber-800 text-sm font-bold tracking-wide mb-8">
                <Sprout className="w-4 h-4" />
                <span>FARM TO FACE</span>
              </div>

              <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-8 leading-[1.1]">
                Authenticity in <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-600 to-yellow-600">
                  Every Drop
                </span>
              </h2>

              <div className="space-y-6 text-lg text-gray-600 leading-relaxed font-light">
                <p>
                  Our journey begins in the nutrient-rich soils where the finest turmeric is grown.
                  We oversee every step of the process, from the careful selection of rhizomes to the
                  gentle extraction methods that preserve the spice's potent properties.
                </p>
                <p>
                  This isn't just a product; it's a promise of purity. No additives, no compromises—just
                  the raw, healing power of nature delivered directly to you.
                </p>
              </div>

              <div className="mt-10 flex items-center gap-6">
                <button
                  onClick={() => document.getElementById('shop-section')?.scrollIntoView({ behavior: 'smooth' })}
                  className="group px-8 py-4 bg-gray-900 text-white rounded-full font-semibold hover:bg-gray-800 transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1 flex items-center gap-3"
                >
                  Discover Our Products
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
                <Link href="/about-us" className="text-gray-900 font-semibold hover:text-amber-600 transition-colors">
                  Read Our Story
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 4. PREMIUM PRODUCT SHOWCASE */}
      <section id="shop-section" className="py-32 px-4 bg-white relative overflow-hidden">
        {/* Subtle mesh gradient background */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-amber-100/40 via-transparent to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-yellow-100/40 via-transparent to-transparent" />

        <div className="max-w-7xl mx-auto relative z-10">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-24"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-50 text-amber-700 text-sm font-semibold mb-6 border border-amber-100">
              <Sparkles className="w-4 h-4" />
              <span>Our Signature Collection</span>
            </div>
            <h2 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 tracking-tight">
              Nature's Purest{" "}
              <span className="relative inline-block">
                <span className="relative z-10 text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-yellow-600">Turmeric</span>
                <span className="absolute bottom-2 left-0 w-full h-3 bg-amber-200/30 -z-0 -rotate-1" />
              </span>
            </h2>
            <p className="text-gray-500 text-xl max-w-2xl mx-auto leading-relaxed font-light">
              Discover our premium turmeric products, carefully crafted from organically grown turmeric
              in our own farms.
            </p>
          </motion.div>

          {/* Product 1: Shuddha Soneri Haldi */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-40"
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              {/* Images Grid */}
              <div className="relative group">
                <div className="grid grid-cols-2 gap-6">
                  <motion.div
                    whileHover={{ y: -10 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className="relative aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl shadow-amber-900/10"
                  >
                    <img
                      src="/sshaldi1.webp"
                      alt="Shuddha Soneri Haldi - Product View"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </motion.div>
                  <motion.div
                    whileHover={{ y: -10 }}
                    transition={{ type: "spring", stiffness: 300, delay: 0.1 }}
                    className="relative aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl shadow-amber-900/10 mt-12"
                  >
                    <img
                      src="/sshaldi2.webp"
                      alt="Shuddha Soneri Haldi - Detail View"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </motion.div>
                </div>

                {/* Floating Badge */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 }}
                  className="absolute bottom-12 left-1/2 -translate-x-1/2 bg-white/90 backdrop-blur-xl p-4 pr-6 rounded-full shadow-2xl border border-amber-100 flex items-center gap-4 whitespace-nowrap"
                >
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-400 to-yellow-600 flex items-center justify-center text-white">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-bold text-gray-900 text-sm">100% Organic</p>
                    <p className="text-xs text-gray-500">Farm Fresh</p>
                  </div>
                </motion.div>
              </div>

              {/* Content */}
              <div className="space-y-8">
                <div>
                  <div className="inline-block px-3 py-1 rounded-full bg-amber-100 text-amber-700 text-xs font-bold uppercase tracking-wider mb-4">
                    Premium Quality
                  </div>
                  <h3 className="text-4xl md:text-6xl font-bold text-gray-900 mb-4 leading-tight">
                    Shuddha <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-yellow-600">
                      Soneri Haldi
                    </span>
                  </h3>
                </div>

                <p className="text-gray-600 text-lg leading-relaxed font-light">
                  Unlock the full potential of turmeric with Shuddha Soneri Haldi expertly crafted products.
                  Our turmeric is carefully curated to retain its natural oils, flavor, and aroma,
                  ensuring maximum bioavailability and efficacy.
                </p>

                {/* Benefits List */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    "Boost Your Immune System",
                    "Reduce Inflammation",
                    "Natural and Sustainable",
                    "Antioxidant-Rich"
                  ].map((benefit, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: idx * 0.1 }}
                      className="flex items-center gap-3"
                    >
                      <div className="w-6 h-6 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0">
                        <CheckCircle2 className="w-4 h-4 text-amber-600" />
                      </div>
                      <span className="text-gray-700 font-medium">{benefit}</span>
                    </motion.div>
                  ))}
                </div>

                {/* Quality Statement */}
                <div className="p-8 rounded-3xl bg-amber-50/50 border border-amber-100 relative overflow-hidden">
                  <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-amber-200/20 rounded-full blur-2xl" />
                  <p className="text-gray-700 italic leading-relaxed relative z-10">
                    "What sets Shuddha Soneri Haldi apart is our unwavering commitment to quality, purity, and
                    sustainability. Our turmeric is grown, harvested, and processed with precision
                    and care."
                  </p>
                </div>

                {/* CTA Button */}
                <button
                  onClick={() => router.push('/shop')}
                  className="px-10 py-5 bg-gradient-to-r from-amber-500 to-yellow-600 text-white rounded-full font-semibold hover:shadow-2xl hover:scale-105 transition-all duration-300 flex items-center gap-2 shadow-amber-500/20 shadow-lg"
                >
                  Explore Product
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </motion.div>

          {/* Product 2: The Golden Turmeric */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              {/* Content - Left Side */}
              <div className="space-y-8 order-2 lg:order-1">
                <div>
                  <div className="inline-block px-3 py-1 rounded-full bg-yellow-100 text-yellow-700 text-xs font-bold uppercase tracking-wider mb-4">
                    Signature Blend
                  </div>
                  <h3 className="text-4xl md:text-6xl font-bold text-gray-900 mb-4 leading-tight">
                    Shuddha Soneri Haldi<br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-500 to-amber-600">
                      The Golden Turmeric
                    </span>
                  </h3>
                </div>

                <p className="text-gray-600 text-lg leading-relaxed font-light">
                  Experience the ancient healing power of turmeric in its most potent form.
                  Whether you're looking to boost your immune system, reduce inflammation, or
                  simply add a hint of warmth to your favorite recipes.
                </p>

                {/* Key Features */}
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { icon: <Leaf className="w-5 h-5" />, text: "Non-GMO" },
                    { icon: <Sparkles className="w-5 h-5" />, text: "High Curcumin" },
                    { icon: <ShieldCheck className="w-5 h-5" />, text: "Lab Tested" },
                    { icon: <Sun className="w-5 h-5" />, text: "Sun Dried" }
                  ].map((feature, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: idx * 0.1 }}
                      className="flex items-center gap-3 p-4 rounded-2xl bg-white border border-stone-100 shadow-sm hover:shadow-md transition-all hover:border-amber-200"
                    >
                      <div className="text-amber-600 bg-amber-50 p-2 rounded-full">{feature.icon}</div>
                      <span className="font-semibold text-gray-700">{feature.text}</span>
                    </motion.div>
                  ))}
                </div>

                {/* CTA Button */}
                <button
                  onClick={() => router.push('/shop')}
                  className="px-10 py-5 bg-gradient-to-r from-yellow-500 to-amber-600 text-white rounded-full font-semibold hover:shadow-2xl hover:scale-105 transition-all duration-300 flex items-center gap-2 shadow-yellow-500/20 shadow-lg"
                >
                  Discover More
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>

              {/* Images Grid - Right Side */}
              <div className="relative group order-1 lg:order-2">
                <div className="grid grid-cols-2 gap-6">
                  <motion.div
                    whileHover={{ y: -10 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className="relative aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl shadow-amber-900/10 mb-12"
                  >
                    <img
                      src="/sshaldi11.webp"
                      alt="The Golden Turmeric - Product View"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </motion.div>
                  <motion.div
                    whileHover={{ y: -10 }}
                    transition={{ type: "spring", stiffness: 300, delay: 0.1 }}
                    className="relative aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl shadow-amber-900/10"
                  >
                    <img
                      src="/sshaldi2.webp"
                      alt="The Golden Turmeric - Detail View"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </motion.div>
                </div>

                {/* Floating Badge */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 }}
                  className="absolute bottom-12 right-1/2 translate-x-1/2 bg-white/90 backdrop-blur-xl p-4 pr-6 rounded-full shadow-2xl border border-yellow-100 flex items-center gap-4 whitespace-nowrap"
                >
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-yellow-400 to-amber-600 flex items-center justify-center text-white">
                    <Sprout className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-bold text-gray-900 text-sm">Farm Fresh</p>
                    <p className="text-xs text-gray-500">Sustainably Grown</p>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 6. WHY CHOOSE US */}
      <section className="py-20 bg-amber-50/30">
        <WhyChoose />
      </section>

      {/* 7. TESTIMONIALS */}
      <Testimonials companySlug="default" />

      {/* FLOATING BUTTONS */}
      <div className="fixed left-6 bottom-8 z-50" style={{ WebkitTapHighlightColor: "transparent" }}>
        <div className="relative" ref={waMenuRef}>
          <button
            ref={waButtonRef}
            onClick={() => setWaMenuOpen((s) => !s)}
            type="button"
            aria-haspopup="menu"
            aria-expanded={waMenuOpen}
            aria-label="Open WhatsApp options"
            className="group inline-flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] shadow-lg shadow-green-500/30 text-white hover:bg-[#20bd5a] transition-all duration-300 transform hover:-translate-y-1 hover:scale-110"
          >
            <svg aria-hidden="true" focusable="false" data-prefix="fab" data-icon="whatsapp" className="w-7 h-7" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" fill="currentColor">
              <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z" />
            </svg>
          </button>

          {/* Menu */}
          <div
            role="menu"
            aria-label="WhatsApp options"
            className={`absolute left-0 bottom-20 z-50 w-72 rounded-2xl shadow-2xl ring-1 ring-black ring-opacity-5 bg-white transition-all transform origin-bottom-left ${waMenuOpen ? "opacity-100 scale-100 pointer-events-auto" : "opacity-0 scale-95 pointer-events-none"}`}
          >
            <div className="p-3 space-y-2">
              <button
                role="menuitem"
                onClick={() => openWaFor(PRIMARY_WA)}
                className="w-full text-left px-4 py-3 text-sm hover:bg-green-50 rounded-xl flex items-center gap-4 transition-colors group"
              >
                <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center group-hover:bg-green-200 transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-[#25D366]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                  </svg>
                </div>
                <div>
                  <span className="block font-bold text-gray-900">Chat with Shuddha Soneri Haldi</span>
                  <span className="text-xs text-gray-500">Sales & Inquiries</span>
                </div>
              </button>

              <button
                role="menuitem"
                onClick={() => openWaFor(SECONDARY_WA)}
                className="w-full text-left px-4 py-3 text-sm hover:bg-blue-50 rounded-xl flex items-center gap-4 transition-colors group"
              >
                <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center group-hover:bg-blue-200 transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-[#1A73E8]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                    <path d="M22 12v6a2 2 0 0 1-2 2H6l-4 4V6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z" />
                  </svg>
                </div>
                <div>
                  <span className="block font-bold text-gray-900">Customer Support</span>
                  <span className="text-xs text-gray-500">Help & Issues</span>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>

      <button
        onClick={scrollToTop}
        aria-label="Scroll to top"
        className={`cursor-pointer fixed right-6 bottom-8 z-50 inline-flex items-center justify-center w-12 h-12 rounded-full shadow-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-400 ${showTopButton ? "opacity-100 translate-y-0" : "opacity-0 pointer-events-none translate-y-4"} bg-white hover:bg-amber-50 text-amber-600 border border-amber-100`}
      >
        <ChevronDown className="w-6 h-6 rotate-180" />
      </button>
    </main>
  )
}
