"use client"

import { FormEvent, useCallback, useEffect, useRef, useState, useMemo, memo } from "react"
import { useParams } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { useSession } from "next-auth/react"
import { Star, ChevronDown, X, Phone, ChevronLeft, ChevronRight } from "lucide-react"
import { format, formatDistanceToNow } from "date-fns"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { useCartStore } from "@/lib/store/cart-store"
import { ProductCard } from "@/components/product-card"
import FAQ from "@/components/FAQ"
import VerifiedImage from '../assets/verifiedtick.png'
import { getCachedSync, fetchWithCache, invalidateCache } from "@/lib/cacheClient"
// import { trackViewContent, trackAddToCart } from "@/lib/facebook-pixel"
import varifiedIcon from '../assets/verifiedtick.png'
import { useToast } from "@/hooks/use-toast"
/* =========================
   Cache configuration  
   ========================= */
const TTL = 1000 * 60 * 5 // 5 minutes: stale-after
const MAX_AGE = 1000 * 60 * 60 * 24 // 24 hours: eviction

function productCacheKey(productId: string) {
  return `product:${productId}`
}

function productReviewsCacheKey(productId: string) {
  return `product:reviews:${productId}`
}

function suggestedProductsCacheKey(companySlug: string, productId: string) {
  return `suggested:products:${companySlug}:${productId}`
}


/* =========================
   API Fetchers
   ========================= */

async function fetchProductAPI(id: string): Promise<Product> {
  const res = await fetch(`/api/products/${id}`, { cache: "no-store" })
  if (!res.ok) throw new Error(`Failed to fetch product: ${res.status}`)
  const data = await res.json()
  if (!data || !data._id) throw new Error("Invalid product data")
  return data
}

async function fetchProductReviewsAPI(id: string): Promise<{ reviews: any[]; summary: any }> {
  try {
    const res = await fetch(`/api/products/${id}/reviews`, { cache: "no-store" })

    if (!res.ok) {
      // Try to get error details from response
      const errorData = await res.json().catch(() => ({}))
      const errorMessage = errorData.error || `Failed to fetch reviews: ${res.status} ${res.statusText}`
      throw new Error(errorMessage)
    }

    return res.json()
  } catch (error) {
    console.error("Error in fetchProductReviewsAPI:", error)
    throw error
  }
}
async function fetchSuggestedProductsAPI(companySlug: string, productId: string): Promise<SuggestedProduct[]> {
  const params = new URLSearchParams({
    company: companySlug,
    limit: "6",
    exclude: productId,
  })
  const res = await fetch(`/api/products?${params}`, { cache: "no-store" })
  if (!res.ok) throw new Error("Failed to fetch suggested products")
  const data = await res.json()
  return data.products || []
}
interface Result {
  image: string
  title: string
  text: string
}

interface Size {
  size: string
  unit: "ml" | "l" | "g" | "kg"
  quantity: number
  price: number
  discountPrice?: number
  stock: number
  sku?: string
}

interface Product {
  _id: string
  name: string
  description: string
  price: number
  discountPrice?: number
  image: string
  images: string[]
  stock: number
  ingredients: string[]
  benefits: string[]
  usage: string
  suitableFor?: string[]
  results?: Result[]
  company?: { name: string; slug: string }
  category?: { name: string }
  sizes?: Size[]
  mrp: string
}

interface SuggestedProduct {
  _id: string
  name: string
  price: number
  discountPrice?: number
  image: string
  company: { name: string; slug: string }
}

type RatingKey = 1 | 2 | 3 | 4 | 5

interface ReviewSummary {
  total: number
  averageRating: number
  ratingCounts: Record<RatingKey, number>
}

interface ProductReview {
  id: string
  productId: string
  userId: string
  rating: number
  comment: string
  userName: string
  userEmail: string
  reply: {
    message: string
    repliedAt: string
    repliedBy: string
    repliedByName: string
  } | null
  createdAt: string
  updatedAt: string
}

const defaultReviewSummary: ReviewSummary = {
  total: 0,
  averageRating: 0,
  ratingCounts: {
    1: 0,
    2: 0,
    3: 0,
    4: 0,
    5: 0,
  },
}

function parseReviewSummary(summary: any): ReviewSummary {
  if (!summary) {
    return { ...defaultReviewSummary, ratingCounts: { ...defaultReviewSummary.ratingCounts } }
  }
  return {
    total: typeof summary.total === "number" ? summary.total : 0,
    averageRating: typeof summary.averageRating === "number" ? summary.averageRating : 0,
    ratingCounts: {
      1: summary.ratingCounts?.[1] ?? 0,
      2: summary.ratingCounts?.[2] ?? 0,
      3: summary.ratingCounts?.[3] ?? 0,
      4: summary.ratingCounts?.[4] ?? 0,
      5: summary.ratingCounts?.[5] ?? 0,
    },
  }
}

function parseProductReview(review: any): ProductReview {
  const resolveId = (value: any) => {
    if (typeof value === "string") return value
    if (value?._id) return value._id.toString()
    if (typeof value?.toString === "function") return value.toString()
    return ""
  }

  const reply = review?.reply
    ? {
      message: typeof review.reply.message === "string" ? review.reply.message : "",
      repliedAt:
        typeof review.reply.repliedAt === "string"
          ? review.reply.repliedAt
          : review.reply.repliedAt instanceof Date
            ? review.reply.repliedAt.toISOString()
            : "",
      repliedBy: resolveId(review.reply.repliedBy),
      repliedByName: typeof review.reply.repliedByName === "string" ? review.reply.repliedByName : "",
    }
    : null

  return {
    id: resolveId(review?.id ?? review?._id),
    productId: resolveId(review?.productId ?? review?.product),
    userId: resolveId(review?.userId ?? review?.user),
    rating: Number(review?.rating) || 0,
    comment: typeof review?.comment === "string" ? review.comment : "",
    userName: typeof review?.userName === "string" ? review.userName : "",
    userEmail: typeof review?.userEmail === "string" ? review.userEmail : "",
    reply: reply && reply.message ? reply : null,
    createdAt:
      typeof review?.createdAt === "string"
        ? review.createdAt
        : review?.createdAt instanceof Date
          ? review.createdAt.toISOString()
          : "",
    updatedAt:
      typeof review?.updatedAt === "string"
        ? review.updatedAt
        : review?.updatedAt instanceof Date
          ? review.updatedAt.toISOString()
          : "",
  }
}

const ProductDetailPage = memo(function ProductDetailPage() {
  const params = useParams()
  const id = params.id as string
  const { data: session } = useSession()
  const { toast } = useToast()
  const addItem = useCartStore((state) => state.addItem)
  const getTotalItems = useCartStore((state) => state.getTotalItems)

  // Instant render from cache (sync)
  const initialProduct = useMemo(() => getCachedSync<Product>(productCacheKey(id), MAX_AGE), [id])
  const initialReviews = useMemo(() => getCachedSync<{ reviews: any[]; summary: any }>(productReviewsCacheKey(id), MAX_AGE), [id])

  const [product, setProduct] = useState<Product | null>(initialProduct ?? null)
  const [suggestedProducts, setSuggestedProducts] = useState<SuggestedProduct[]>([])
  const [loading, setLoading] = useState(!initialProduct)
  const [quantity, setQuantity] = useState(1)
  const [selectedImage, setSelectedImage] = useState(0)
  const [selectedSize, setSelectedSize] = useState<Size | null>(null)
  const [reviews, setReviews] = useState<ProductReview[]>(initialReviews ? (initialReviews.reviews || []).map(parseProductReview) : [])
  const [reviewSummary, setReviewSummary] = useState<ReviewSummary>(initialReviews ? parseReviewSummary(initialReviews.summary) : defaultReviewSummary)
  const [reviewsLoading, setReviewsLoading] = useState(!initialReviews)
  const [submittingReview, setSubmittingReview] = useState(false)
  const [ratingInput, setRatingInput] = useState<RatingKey | 0>(0)
  const [hoverRating, setHoverRating] = useState<RatingKey | 0>(0)
  const [comment, setComment] = useState("")
  const [userName, setUserName] = useState("")
  const [userEmail, setUserEmail] = useState("")
  const [activeTab, setActiveTab] = useState("ingredients")
  const [expanded, setExpanded] = useState(false)
  const [showReviewModal, setShowReviewModal] = useState(false)
  const [showAllReviews, setShowAllReviews] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const reviewsFetchRef = useRef(false)
  const [showImageModal, setShowImageModal] = useState(false)
  const [showBulkOrderModal, setShowBulkOrderModal] = useState(false)


  // Load product and suggested products
  useEffect(() => {
    let mounted = true

    async function loadProduct() {
      if (!id) return
      setLoading(true)
      try {
        const data = await fetchWithCache<Product>(
          productCacheKey(id),
          () => fetchProductAPI(id),
          { ttlMs: TTL, maxAgeMs: MAX_AGE, backgroundRefresh: true, persistToStorage: true }
        )
        if (!mounted) return

        setProduct(data)

        // Track ViewContent event for Facebook Pixel
        // trackViewContent(data._id, data.name, data.discoucntPrice || data.price)

        // Fetch suggested products if company available
        if (data?.company?.slug) {
          loadSuggested(data.company.slug)
        }
      } catch (error) {
        console.error("Error fetching product:", error)
        if (!mounted) return
        setProduct(null)
      } finally {
        if (!mounted) return
        setLoading(false)
      }
    }

    async function loadSuggested(companySlug: string) {
      try {
        const data = await fetchWithCache<SuggestedProduct[]>(
          suggestedProductsCacheKey(companySlug, id),
          () => fetchSuggestedProductsAPI(companySlug, id),
          { ttlMs: TTL, maxAgeMs: MAX_AGE, backgroundRefresh: true, persistToStorage: true }
        )
        if (!mounted) return
        setSuggestedProducts(data)
      } catch (error) {
        console.error("Error fetching suggested products:", error)
      }
    }

    loadProduct()
    return () => {
      mounted = false
    }
  }, [id])

  const loadReviews = useCallback(async () => {
    if (!id || reviewsFetchRef.current) return
    reviewsFetchRef.current = true
    setReviewsLoading(true)
    try {
      const data = await fetchWithCache<{ reviews: any[]; summary: any }>(
        productReviewsCacheKey(id),
        () => fetchProductReviewsAPI(id),
        { ttlMs: TTL * 2, maxAgeMs: MAX_AGE, backgroundRefresh: false, persistToStorage: true }
      )
      setReviews((data.reviews || []).map(parseProductReview))
      setReviewSummary(parseReviewSummary(data.summary))
    } catch (error) {
      console.error("Error fetching reviews:", error)
      setReviews([])
      setReviewSummary({ ...defaultReviewSummary, ratingCounts: { ...defaultReviewSummary.ratingCounts } })
    } finally {
      reviewsFetchRef.current = false
      setReviewsLoading(false)
    }
  }, [id])

  useEffect(() => {
    if (session?.user) {
      if (session.user.name) setUserName(session.user.name)
      if (session.user.email) setUserEmail(session.user.email)
    }
  }, [session])

  useEffect(() => {
    if (!initialReviews) {
      loadReviews()
    }
  }, [initialReviews, loadReviews])

  // Auto-select first available size when product loads
  useEffect(() => {
    if (product?.sizes && product.sizes.length > 0 && !selectedSize) {
      const firstAvailableSize = product.sizes.find(size => size.stock > 0)
      if (firstAvailableSize) {
        setSelectedSize(firstAvailableSize)
      }
    }
  }, [product, selectedSize])

  const handleAddToCart = () => {
    if (!product) return

    // Check cart limit - max 5 products
    const totalItems = getTotalItems()
    if (totalItems >= 5) {
      setShowBulkOrderModal(true)
      return
    }

    // Check if product has sizes and require selection (fallback in case no sizes available)
    if (product.sizes && product.sizes.length > 0 && !selectedSize) {
      toast({
        title: "Size required",
        description: "Please select a size before adding to cart.",
        variant: "destructive",
      })
      return
    }

    // Check stock availability
    const stockToCheck = selectedSize ? selectedSize.stock : product.stock
    if (stockToCheck === 0) {
      toast({
        title: "Out of stock",
        description: "This item is currently out of stock.",
        variant: "destructive",
      })
      return
    }

    addItem({
      productId: product._id,
      name: product.name,
      price: selectedSize ? selectedSize.price : product.price,
      discountPrice: selectedSize ? selectedSize.discountPrice : product.discountPrice,
      image: product.image,
      quantity,
      company: product.company || { name: "Unknown", slug: "unknown" },
      selectedSize: selectedSize || undefined,
    })

    // Track AddToCart event for Facebook Pixel
    const itemPrice = selectedSize ? selectedSize.price : product.price
    const itemDiscountPrice = selectedSize ? selectedSize.discountPrice : product.discountPrice
    // trackAddToCart(product._id, product.name, itemDiscountPrice || itemPrice, quantity)

    toast({
      title: "Added to cart",
      description: `${quantity} x ${product.name}${selectedSize ? ` (${selectedSize.size})` : ""} has been added to your cart.`,
    })

    setQuantity(1)
    setSelectedSize(null)
  }

  const handleSubmitReview = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!id) return
    if (!session?.user?.id) {
      toast({
        title: "Login required",
        description: "Please sign in to submit a review.",
        variant: "destructive",
      })
      return
    }

    if (!ratingInput || ratingInput < 1 || ratingInput > 5) {
      toast({
        title: "Invalid rating",
        description: "Please select a star rating.",
        variant: "destructive",
      })
      return
    }

    if (!comment.trim()) {
      toast({
        title: "Comment required",
        description: "Please enter your review text.",
        variant: "destructive",
      })
      return
    }

    if (!userName.trim()) {
      toast({
        title: "Name required",
        description: "Please provide your name.",
        variant: "destructive",
      })
      return
    }

    if (!userEmail.trim()) {
      toast({
        title: "Email required",
        description: "Please provide your email.",
        variant: "destructive",
      })
      return
    }

    setSubmittingReview(true)
    try {
      const res = await fetch(`/api/products/${id}/reviews`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          rating: ratingInput,
          comment,
          userName,
          userEmail,
        }),
      })

      if (!res.ok) {
        const error = await res.json().catch(() => ({ error: "Failed to submit review" }))
        toast({
          title: "Review failed",
          description: error.error || "Could not submit review",
          variant: "destructive",
        })
        return
      }

      const data = await res.json()
      if (data.review) {
        setReviews((prev) => [parseProductReview(data.review), ...prev.filter((item) => item.userId !== (session?.user?.id || ""))])
      } else if (Array.isArray(data.reviews)) {
        setReviews(data.reviews.map(parseProductReview))
      }
      setReviewSummary(parseReviewSummary(data.summary))
      setRatingInput(0)
      setHoverRating(0)
      setComment("")

      toast({
        title: "Review submitted",
        description: "Thank you for your feedback!",
      })
    } catch (error) {
      console.error("Error submitting review:", error)
      toast({
        title: "Review failed",
        description: "Could not submit review.",
        variant: "destructive",
      })
    } finally {
      setSubmittingReview(false)
    }
  }

  const ratingPercentage = useCallback(
    (rating: RatingKey) => {
      if (!reviewSummary.total) return 0
      return Math.round((reviewSummary.ratingCounts[rating] / reviewSummary.total) * 100)
    },
    [reviewSummary],
  )

  // Zoom effect setup - Amazon-style image zoom
  const zoomScale = 2;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const container = containerRef.current;
    if (!container) return;

    const rect = container.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Calculate transform origin based on cursor position
    const originX = (x / rect.width) * 100;
    const originY = (y / rect.height) * 100;

    // Apply zoom transform
    const image = container.querySelector('img') as HTMLImageElement;
    if (image) {
      image.style.transformOrigin = `${originX}% ${originY}%`;
      image.style.transform = `scale(${zoomScale})`;
    }
  };

  const handleMouseEnter = () => {
    const container = containerRef.current;
    if (!container) return;

    const image = container.querySelector('img') as HTMLImageElement;
    if (image) {
      image.style.transition = 'transform 0.2s ease-out';
      image.style.transform = `scale(${zoomScale})`;
    }
  };

  const handleMouseLeave = () => {
    const container = containerRef.current;
    if (!container) return;

    const image = container.querySelector('img') as HTMLImageElement;
    if (image) {
      image.style.transition = 'transform 0.2s ease-out';
      image.style.transform = 'scale(1)';
    }
  };

  // Early returns AFTER all hooks are defined
  if (loading) {
    return (
      <main className="min-h-screen bg-white">
        <div className="max-w-7xl mx-auto px-4 py-8 md:py-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            <div className="space-y-4">
              <div className="relative w-full aspect-square rounded-xl border bg-muted animate-pulse" />
              <div className="grid grid-cols-4 gap-3">
                {Array.from({ length: 4 }).map((_, idx) => (
                  <div key={idx} className="h-20 rounded-lg border bg-muted animate-pulse" />
                ))}
              </div>
            </div>

            <div className="space-y-8">
              <div className="space-y-4">
                <div className="h-8 w-3/4 rounded bg-muted animate-pulse" />
                <div className="h-4 w-1/2 rounded bg-muted animate-pulse" />
                <div className="h-10 w-full rounded bg-muted animate-pulse" />
              </div>

              <div className="space-y-3">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <div key={idx} className="h-4 w-full rounded bg-muted animate-pulse" />
                ))}
              </div>

              <div className="flex gap-3">
                <div className="h-11 w-32 rounded bg-muted animate-pulse" />
                <div className="h-11 w-32 rounded bg-muted animate-pulse" />
              </div>
            </div>
          </div>

          <div className="mt-12">
            <div className="h-6 w-40 rounded bg-muted animate-pulse" />
            <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-6">
              {Array.from({ length: 3 }).map((_, idx) => (
                <div key={idx} className="h-36 rounded-xl border bg-muted animate-pulse" />
              ))}
            </div>
          </div>
        </div>
      </main>
    )
  }

  if (!product) {
    return (
      <main className="min-h-screen bg-[#FAF8F5] flex items-center justify-center">
        <p className="text-muted-foreground">Product not found</p>
      </main>
    )
  }

  // Calculate price and discount based on selected size or product default
  const currentPrice = selectedSize ? selectedSize.price : product.price
  const currentDiscountPrice = selectedSize ? selectedSize.discountPrice : product.discountPrice
  const discount = currentDiscountPrice
    ? Math.round(((currentPrice - currentDiscountPrice) / currentPrice) * 100)
    : 0
  const displayPrice = currentDiscountPrice || currentPrice
  // Check if product has sizes
  const hasSizes = product.sizes && product.sizes.length > 0;

  return (
    <main className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 py-8 md:py-12">



        <div className="rounded-3xl border border-amber-200 bg-gradient-to-br from-white to-amber-50/30 p-6 md:p-10 mb-12 shadow-2xl shadow-amber-900/10 relative overflow-hidden">
          {/* Decorative background elements */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-amber-200/10 rounded-full blur-3xl -z-10" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-yellow-200/10 rounded-full blur-3xl -z-10" />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 relative z-10">
            {/* Images */}
            <div className="space-y-5">
              {/* Main image */}
              <div
                ref={containerRef}
                className="relative w-full aspect-square bg-white rounded-2xl overflow-hidden border-2 border-amber-100 cursor-zoom-in shadow-xl hover:shadow-2xl transition-shadow duration-300 group"
                onMouseMove={handleMouseMove}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
                onClick={() => setShowImageModal(true)}
              >
                {product.images?.[selectedImage] ? (
                  <Image
                    src={product.images[selectedImage]}
                    alt={product.name}
                    fill
                    className="object-cover transition-transform duration-200"
                    style={{ transformOrigin: 'center center' }}
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-400">No image</div>
                )}

                {/* Discount badge */}
                {discount > 0 && (
                  <div className="absolute top-5 right-5 z-20">
                    <div className="bg-gradient-to-r from-red-600 to-red-500 text-white px-4 py-2 rounded-full font-bold text-sm shadow-lg flex items-center gap-1">
                      <span className="text-base">{discount}%</span>
                      <span className="uppercase tracking-wider text-xs">OFF</span>
                    </div>
                  </div>
                )}

                {/* View Full Screen Icon */}
                <div className="absolute bottom-5 right-5 bg-black/60 backdrop-blur-md text-white p-3 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                  </svg>
                </div>
              </div>

              {/* Horizontal thumbnails */}
              <div className="flex gap-3 overflow-x-auto pb-2 snap-x snap-mandatory scrollbar-hide">
                {product.images?.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImage(idx)}
                    className={`relative flex-shrink-0 w-20 h-20 rounded-xl overflow-hidden border-2 transition-all snap-start hover:scale-105 ${selectedImage === idx
                      ? "border-amber-500 shadow-lg shadow-amber-500/30 ring-2 ring-amber-200"
                      : "border-amber-100 hover:border-amber-300"
                      }`}
                  >
                    <Image
                      src={img}
                      alt={`${product.name} ${idx}`}
                      width={80}
                      height={80}
                      className="object-cover w-full h-full cursor-pointer"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Product Details */}
            <div className="space-y-6">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-100 border border-amber-200 text-amber-800 text-xs font-bold uppercase tracking-wider mb-3">
                  <span className="w-2 h-2 bg-amber-500 rounded-full animate-pulse" />
                  {product.company?.name || "Premium Brand"}
                </div>
                <h1 className="product-title text-3xl md:text-5xl font-bold text-gray-900 mb-4 leading-tight">{product.name}</h1>

                <div className="flex items-center gap-4 mb-4">
                  <div className="flex items-center gap-2 bg-gradient-to-r from-amber-50 to-yellow-50 px-4 py-2 rounded-xl border border-amber-200 shadow-sm">
                    <Star className="h-5 w-5 fill-amber-400 stroke-amber-400" />
                    <span className="text-xl font-bold text-gray-900">{reviewSummary?.averageRating?.toFixed?.(1) ?? "0.0"}</span>
                    <span className="text-sm text-gray-500">({reviewSummary?.total ?? 0} reviews)</span>
                  </div>
                </div>
              </div>

              {/* Price area */}
              <div className="space-y-3 pb-6 border-b-2 border-amber-100">
                <div className="flex items-end gap-6 flex-wrap">
                  <div>
                    <p className="text-sm text-gray-500 mb-1 font-medium">Special Price</p>
                    <div className="text-5xl md:text-6xl font-extrabold bg-gradient-to-r from-amber-600 to-yellow-600 bg-clip-text text-transparent">
                      ₹{displayPrice}
                    </div>
                    {currentDiscountPrice && (
                      <div className="text-lg text-gray-400 line-through mt-1">MRP ₹{currentPrice}</div>
                    )}
                  </div>

                  <div className="ml-auto">
                    <div className="inline-block bg-green-100 text-green-800 px-4 py-2 rounded-xl text-sm font-bold border border-green-200 shadow-sm">
                      ✓ Incl. of all taxes
                    </div>
                    {currentDiscountPrice && (
                      <p className="text-sm text-green-600 font-semibold mt-2">
                        You save ₹{(currentPrice - currentDiscountPrice).toLocaleString()}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Short description */}
              {product.description && (
                <div className="bg-amber-50/50 rounded-2xl p-5 border border-amber-100">
                  <p
                    className="text-gray-700 leading-relaxed"
                    style={
                      expanded
                        ? {}
                        : {
                          display: "-webkit-box",
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: "vertical",
                          overflow: "hidden",
                        }
                    }
                  >
                    {product.description}
                  </p>

                  <button
                    onClick={() => setExpanded(!expanded)}
                    className="mt-3 text-amber-700 font-semibold hover:text-amber-800 cursor-pointer text-sm flex items-center gap-1"
                  >
                    {expanded ? "Read less" : "Read more"}
                    <ChevronDown className={`w-4 h-4 transition-transform ${expanded ? 'rotate-180' : ''}`} />
                  </button>
                </div>
              )}

              {/* Size Selection */}
              {hasSizes && (
                <div className="space-y-3 pt-2 pb-4 border-b-2 border-amber-100">
                  <label className="block text-base font-bold text-gray-900">Select Size</label>
                  <select
                    value={selectedSize ? `${selectedSize.size}-${selectedSize.quantity}` : ""}
                    onChange={(e) => {
                      if (!e.target.value) {
                        setSelectedSize(null);
                        return;
                      }
                      const selected = product?.sizes.find(
                        (s) => `${s.size}-${s.quantity}` === e.target.value
                      );
                      setSelectedSize(selected || null);
                    }}
                    className="w-full px-5 py-4 border-2 border-amber-200 rounded-xl bg-white font-medium text-gray-900 focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-200 transition-all cursor-pointer shadow-sm hover:border-amber-300"
                  >
                    <option value="">Choose a size...</option>
                    {product.sizes?.map((size, idx) => (
                      <option
                        key={idx}
                        value={`${size.size}-${size.quantity}`}
                        disabled={size.stock === 0}
                      >
                        {size.size} ({size.quantity}{size.unit}) - ₹{size.discountPrice ? size.discountPrice.toLocaleString() : size.price.toLocaleString()}
                        {size.stock === 0 && " - Out of Stock"}
                      </option>
                    ))}
                  </select>

                  {selectedSize && (
                    <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-4">
                      <p className="text-sm font-semibold text-gray-900">
                        {selectedSize.stock < 3 ? "⚠️ Out of stock" : "✓ In stock"}
                      </p>
                      {selectedSize.discountPrice && selectedSize.stock >= 3 && (
                        <p className="text-sm text-green-600 font-medium mt-1">
                          You save ₹{(selectedSize.price - selectedSize.discountPrice).toLocaleString()}
                        </p>
                      )}
                    </div>
                  )}
                </div>
              )}

              {/* Quantity + Add to Cart */}
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-4 items-stretch sm:items-center">
                <div className="flex items-center border-2 border-amber-200 rounded-xl overflow-hidden bg-white shadow-sm w-full sm:w-auto">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-4 sm:px-6 py-3 sm:py-4 text-gray-700 hover:bg-amber-50 font-bold cursor-pointer transition-colors flex-1 sm:flex-none"
                  >
                    −
                  </button>
                  <span className="px-6 sm:px-8 py-3 sm:py-4 font-bold text-gray-900 min-w-[60px] text-center border-x-2 border-amber-200 bg-amber-50/30">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-4 sm:px-6 py-3 sm:py-4 text-gray-700 hover:bg-amber-50 font-bold cursor-pointer transition-colors flex-1 sm:flex-none"
                  >
                    +
                  </button>
                </div>

                {(
                  hasSizes
                    ? !selectedSize || selectedSize.stock <= 1
                    : product.stock <= 1
                ) ? (
                  <Button
                    className="w-full sm:flex-1 bg-gray-300 text-gray-700 font-bold py-4 sm:py-6 rounded-xl text-base sm:text-lg cursor-not-allowed shadow-lg"
                    disabled
                  >
                    Out of Stock
                  </Button>
                ) : (
                  <Button
                    className="w-full sm:flex-1 bg-gradient-to-r from-amber-600 to-yellow-600 hover:from-amber-700 hover:to-yellow-700 text-white font-bold py-4 sm:py-6 rounded-xl text-base sm:text-lg cursor-pointer shadow-xl hover:shadow-2xl hover:scale-[1.02] transition-all duration-300"
                    onClick={handleAddToCart}
                  >
                    Add to Cart
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>



        {/* FAQ Section */}
        <div className="mb-12">
          <FAQ companySlug={product.company?.slug} />
        </div>


        {/* Reviews Section */}
        <div className="rounded-3xl border border-amber-200 bg-gradient-to-br from-white to-amber-50/20 p-4 sm:p-6 md:p-8 lg:p-12 mb-12 shadow-xl shadow-amber-900/5">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
            {/* Left Side - Rating Summary */}
            <div className="border-2 border-amber-100 rounded-2xl bg-gradient-to-br from-amber-50 to-yellow-50/30 p-5 sm:p-6 md:p-8 shadow-lg">
              {/* Header with verified badge */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                  <h3 className="text-lg sm:text-xl font-bold text-gray-900">Ratings & Reviews</h3>
                  <div className="hidden sm:block w-px h-6 bg-amber-200"></div>
                  <div className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-full border border-amber-200 shadow-sm w-fit">
                    <Image
                      src={VerifiedImage}
                      alt="verified"
                      width={16}
                      height={16}
                      className="inline-block w-4 h-4"
                    />
                    <span className="text-xs text-gray-700 font-medium">Verified only</span>
                  </div>
                </div>

                <Button
                  variant="ghost"
                  className="text-amber-700 hover:text-amber-800 hover:bg-amber-100 font-bold text-xs sm:text-sm px-4 sm:px-5 py-2 sm:py-2.5 h-auto border-2 border-amber-500 rounded-xl cursor-pointer shadow-sm hover:shadow-md transition-all w-full sm:w-auto"
                  onClick={() => setShowReviewModal(true)}
                >
                  Rate Product
                </Button>
              </div>

              {/* Rating Score */}
              <div className="flex items-center gap-2 sm:gap-3 mb-2">
                <span className="text-4xl sm:text-5xl md:text-6xl font-extrabold bg-gradient-to-r from-amber-600 to-yellow-600 bg-clip-text text-transparent">{reviewSummary.averageRating.toFixed(1)}</span>
                <span className="text-2xl sm:text-3xl">⭐</span>
              </div>
              <p className="text-xs sm:text-sm text-gray-600 mb-6 sm:mb-8 font-medium">Based on {reviewSummary.total} Reviews</p>

              {/* Rating Bars */}
              <div className="space-y-3 sm:space-y-4">
                {[5, 4, 3, 2, 1].map((rating) => (
                  <div key={rating} className="flex items-center gap-2 sm:gap-3 md:gap-4">
                    <span className="text-xs sm:text-sm font-bold text-gray-700 w-8 sm:w-10">{rating} ★</span>
                    <div className="flex-1 h-2 sm:h-3 bg-amber-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-amber-500 to-yellow-500 transition-all duration-500 rounded-full"
                        style={{
                          width: `${ratingPercentage(rating as RatingKey)}%`,
                          display: ratingPercentage(rating as RatingKey) > 0 ? 'block' : 'none'
                        }}
                      />
                    </div>
                    <span className="text-xs sm:text-sm font-semibold text-gray-600 w-10 sm:w-12 text-right">
                      ({reviewSummary.ratingCounts[rating as RatingKey] || 0})
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Side - Reviews List */}
            <div className="border-2 border-amber-100 rounded-2xl bg-white p-5 sm:p-6 md:p-8 shadow-lg">
              {/* Header with buttons */}
              <div className="flex items-center justify-between mb-6">
                {reviews.length > 0 && (
                  <button
                    className="bg-transparent hover:bg-amber-50 text-amber-700 font-bold py-2 sm:py-2.5 px-4 sm:px-6 rounded-xl text-xs sm:text-sm border-2 border-amber-500 transition-all ml-auto cursor-pointer shadow-sm hover:shadow-md"
                    onClick={() => setShowAllReviews(true)}
                  >
                    View all Reviews
                  </button>
                )}
              </div>

              {/* Reviews List */}
              <div className="space-y-5 sm:space-y-6">
                {reviewsLoading ? (
                  <p className="text-gray-500 text-center py-8 sm:py-12 text-sm">Loading reviews...</p>
                ) : reviews.length === 0 ? (
                  <div className="text-center py-8 sm:py-12 text-gray-600 bg-amber-50/50 rounded-xl border border-amber-100">
                    <p className="font-semibold text-sm sm:text-base mb-2">No reviews yet</p>
                    <p className="text-xs sm:text-sm">Be the first to review this product!</p>
                  </div>
                ) : (
                  reviews.slice(0, 3).map((review) => (
                    <div key={review.id} className="pb-5 sm:pb-6 border-b border-amber-100 last:border-b-0 last:pb-0">
                      {/* User Info with Avatar */}
                      <div className="flex items-start gap-2 sm:gap-3 mb-2 sm:mb-3">
                        <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-gradient-to-br from-amber-500 to-yellow-600 flex items-center justify-center text-white font-bold text-sm sm:text-base flex-shrink-0 shadow-md">
                          {review.userName?.charAt(0).toUpperCase() || "A"}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-bold text-gray-900 text-sm sm:text-base mb-1">{review.userName || "Anonymous"}</p>
                          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-xs text-gray-600">
                            <div className="flex items-center gap-1 sm:gap-1.5">
                              <img src={varifiedIcon.src} alt="verified" className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                              <span>Verified user</span>
                            </div>
                            {review.createdAt && (
                              <span className="text-gray-400">
                                • {formatDistanceToNow(new Date(review.createdAt), { addSuffix: true })}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Review Text */}
                      <p className="text-xs sm:text-sm text-gray-700 leading-relaxed line-clamp-3 pl-11 sm:pl-14">
                        {review.comment}
                      </p>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Review Modal */}
        <Dialog open={showReviewModal} onOpenChange={setShowReviewModal}>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="text-2xl font-bold text-gray-900">Write a Review</DialogTitle>
            </DialogHeader>

            {session?.user ? (
              <form className="space-y-6" onSubmit={(e) => {
                handleSubmitReview(e)
                setShowReviewModal(false)
              }}>
                <div>
                  <p className="text-sm font-semibold text-gray-900 mb-3">Your Rating *</p>
                  <div className="flex items-center gap-3">
                    {[1, 2, 3, 4, 5].map((rating) => (
                      <button
                        key={rating}
                        type="button"
                        onClick={() => setRatingInput(rating as RatingKey)}
                        onMouseEnter={() => setHoverRating(rating as RatingKey)}
                        onMouseLeave={() => setHoverRating(0)}
                        className="focus:outline-none transition-transform hover:scale-110"
                      >
                        <Star
                          className={`h-10 w-10 ${(hoverRating || ratingInput) >= rating
                            ? "fill-amber-400 stroke-amber-400"
                            : "stroke-gray-300"
                            }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-sm font-semibold text-gray-900 mb-3">Your Review *</p>
                  <Textarea
                    value={comment}
                    onChange={(event) => setComment(event.target.value)}
                    rows={5}
                    placeholder="Share your experience with this product"
                    required
                    className="bg-white border-2 border-gray-200 focus:border-[#8B7355] rounded-lg resize-none"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm font-semibold text-gray-900 mb-3">Name *</p>
                    <Input
                      value={userName}
                      onChange={(event) => setUserName(event.target.value)}
                      required
                      className="bg-white border-2 border-gray-200 focus:border-[#8B7355] rounded-lg"
                    />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900 mb-3">Email *</p>
                    <Input
                      type="email"
                      value={userEmail}
                      onChange={(event) => setUserEmail(event.target.value)}
                      required
                      className="bg-white border-2 border-gray-200 focus:border-[#8B7355] rounded-lg"
                    />
                  </div>
                </div>

                <div className="flex gap-4 justify-end">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setShowReviewModal(false)}
                    className="px-6 py-2 rounded-lg"
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    disabled={submittingReview}
                    className="bg-[#8B7355] hover:bg-[#756045] text-white font-semibold py-2 px-8 rounded-lg"
                  >
                    {submittingReview ? "Submitting..." : "Submit Review"}
                  </Button>
                </div>
              </form>
            ) : (
              <div className="text-center py-8">
                <p className="text-gray-600 mb-4">
                  Please{" "}
                  <Link href="/auth/login" className="text-[#8B7355] font-semibold underline hover:text-[#756045]">
                    sign in
                  </Link>{" "}
                  to submit a review.
                </p>
              </div>
            )}
          </DialogContent>
        </Dialog>

        {/* All Reviews Modal */}
        <Dialog open={showAllReviews} onOpenChange={setShowAllReviews}>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="text-2xl font-bold text-gray-900">All Reviews ({reviews.length})</DialogTitle>
            </DialogHeader>

            <div className="space-y-5">
              {reviews.map((review) => (
                <div key={review.id} className="pb-5 border-b border-gray-100 last:border-b-0 last:pb-0">
                  <div className="flex items-start gap-3 mb-2.5">
                    <div className="w-11 h-11 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                      {review.userName?.charAt(0).toUpperCase() || "A"}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-0.5">
                        <p className="font-bold text-gray-900 text-sm">{review.userName || "Anonymous"}</p>
                        <div className="flex items-center justify-center w-4 h-4 rounded-full bg-blue-500">
                          <span className="text-white text-xs font-bold">✓</span>
                        </div>
                      </div>
                      <p className="text-xs text-blue-600 font-semibold mb-1.5">Verify users</p>
                      {review.createdAt && (
                        <p className="text-xs text-gray-500">
                          {formatDistanceToNow(new Date(review.createdAt), { addSuffix: true })}
                          <span className="ml-1 text-gray-500">({format(new Date(review.createdAt), "dd MMM yyyy")})</span>
                        </p>
                      )}
                      <div className="flex items-center gap-0.5">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            className={`h-3 w-3 ${review.rating >= star ? "fill-amber-400 stroke-amber-400" : "fill-gray-200 stroke-gray-200"
                              }`}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                  <p className="text-xs text-gray-700 leading-relaxed mb-3">{review.comment}</p>
                  {review.reply && (
                    <div className="bg-blue-50 border-l-4 border-blue-600 rounded-r-lg p-4">
                      <p className="text-xs font-bold text-gray-900 mb-1">
                        <span className="text-blue-600">sshaldi</span> replied
                      </p>
                      <p className="text-xs text-gray-700 leading-relaxed">{review.reply.message}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </DialogContent>
        </Dialog>

        {showImageModal && (
          <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
            <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-2 sm:p-4">
              <div className="bg-white rounded-xl sm:rounded-2xl w-full max-w-3xl max-h-[95vh] overflow-auto shadow-2xl relative">
                {/* Close Button */}
                <button
                  onClick={() => setShowImageModal(false)}
                  className="absolute top-2 right-2 sm:top-3 sm:right-3 z-50 bg-white hover:bg-gray-100 text-gray-800 p-1.5 rounded-full transition-all shadow-lg hover:shadow-xl"
                >
                  <X className="h-4 w-4" />
                </button>

                <div className="p-3 sm:p-4">
                  {/* Main Image Display */}
                  <div className="relative w-full aspect-square bg-[#F5F5F0] rounded-lg sm:rounded-xl overflow-hidden mb-3">
                    <img
                      src={product.images[selectedImage]}
                      alt={product.name}
                      className="w-full h-full object-contain"
                    />

                    {/* Navigation Arrows - Cleaner Design */}
                    {product.images.length > 1 && (
                      <>
                        <button
                          onClick={() => setSelectedImage((prev) => (prev > 0 ? prev - 1 : product.images.length - 1))}
                          className="absolute left-2 sm:left-3 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-gray-800 p-1.5 rounded-lg transition-all shadow-md hover:shadow-lg"
                        >
                          <ChevronLeft className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => setSelectedImage((prev) => (prev < product.images.length - 1 ? prev + 1 : 0))}
                          className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-gray-800 p-1.5 rounded-lg transition-all shadow-md hover:shadow-lg"
                        >
                          <ChevronRight className="h-4 w-4" />
                        </button>
                      </>
                    )}

                    {/* Image Counter */}
                    <div className="absolute bottom-2 sm:bottom-3 left-1/2 -translate-x-1/2 bg-white/90 backdrop-blur-sm text-gray-800 px-2.5 py-1 rounded-full text-xs font-medium shadow-md">
                      {selectedImage + 1} / {product.images.length}
                    </div>
                  </div>

                  {/* Horizontal Thumbnail Strip - For All Screen Sizes */}
                  <div className="relative">
                    <div className="flex gap-2 overflow-x-auto pb-1 snap-x snap-mandatory hide-scrollbar">
                      {product.images?.map((img, idx) => (
                        <button
                          key={idx}
                          onClick={() => setSelectedImage(idx)}
                          className={`relative flex-shrink-0 w-14 h-14 sm:w-16 sm:h-16 rounded-lg overflow-hidden border-2 transition-all snap-start ${selectedImage === idx
                            ? "border-[#8B7355] shadow-md scale-105"
                            : "border-gray-200 hover:border-gray-400"
                            }`}
                        >
                          <img
                            src={img}
                            alt={`${product.name} ${idx + 1}`}
                            className="object-cover w-full h-full"
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>


              </div>
            </div>
          </div>
        )}
        {/* Bulk Order Modal */}
        <Dialog open={showBulkOrderModal} onOpenChange={setShowBulkOrderModal}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Want to do a bulk order?</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <p className="text-sm text-gray-600">
                You've reached the maximum of 5 products in your cart. For bulk orders, please contact us directly.
              </p>

              <div className="bg-blue-50 p-4 rounded-lg space-y-3">
                <p className="font-semibold text-sm text-gray-900">Contact Our Team:</p>
                <div className="space-y-2">
                  <a
                    href="tel:+919820623835"
                    className="flex items-center gap-3 p-2 bg-white rounded border border-blue-200 hover:bg-blue-100 transition-colors"
                  >
                    <Phone className="w-5 h-5 text-blue-600" />
                    <span className="text-sm font-medium text-blue-600">+91 9820623835</span>
                  </a>
                  <a
                    href="tel:+919819079079"
                    className="flex items-center gap-3 p-2 bg-white rounded border border-blue-200 hover:bg-blue-100 transition-colors"
                  >
                    <Phone className="w-5 h-5 text-blue-600" />
                    <span className="text-sm font-medium text-blue-600">+91 9819079079</span>
                  </a>
                </div>
              </div>

              <div className="flex gap-2 pt-2">
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={() => setShowBulkOrderModal(false)}
                >
                  Continue Shopping
                </Button>
                <Button
                  className="flex-1"
                  style={{ backgroundColor: "#B18D0C" }}
                  onClick={() => {
                    window.location.href = "tel:+919820623835"
                  }}
                >
                  Call Now
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>


        {/* Suggested Products */}
        {suggestedProducts.length > 0 && (
          <div className="border border-gray-300 rounded-xl bg-amber-50 p-6 md:p-10 mb-10">
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8 text-center">Recent View Products</h3>
            <div className="w-full overflow-x-auto scrollbar-hide">
              <div className="flex gap-6 pb-4 sm:grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 sm:overflow-visible">
                {suggestedProducts.map((suggestedProduct) => (
                  <div
                    key={suggestedProduct._id}
                    className="flex-shrink-0 w-[240px] sm:w-auto"
                  >
                    <ProductCard
                      id={suggestedProduct._id}
                      name={suggestedProduct.name}
                      price={suggestedProduct.price}
                      discountPrice={suggestedProduct.discountPrice}
                      image={suggestedProduct.image}
                      company={suggestedProduct.company}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        <style jsx>{`
  .scrollbar-hide {
    -ms-overflow-style: none;
    scrollbar-width: none;
  }
  .scrollbar-hide::-webkit-scrollbar {
    display: none;
  }

   .no-scrollbar::-webkit-scrollbar {
        display: none;
      }
      .no-scrollbar {
        -ms-overflow-style: none; /* IE and Edge */
        scrollbar-width: none; /* Firefox */
      }
`}</style>
      </div>
    </main>
  )
})

ProductDetailPage.displayName = 'ProductDetailPage'

export default ProductDetailPage
