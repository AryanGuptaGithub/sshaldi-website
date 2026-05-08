"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { useCartStore } from "@/lib/store/cart-store"
import { useToast } from "@/hooks/use-toast"
import { ShoppingCart, Star, Phone, ArrowRight } from "lucide-react"
import { useRouter } from "next/navigation"
import { motion } from "motion/react"

interface Size {
  size: string
  unit: "ml" | "l" | "g" | "kg"
  quantity: number
  price: number
  discountPrice?: number
  stock: number
}

interface ProductCardProps {
  id: string
  name: string
  price: number
  discountPrice?: number
  image?: string
  company: { name: string; slug: string }
  size?: "sm" | "md"
  hasMultipleSizes?: boolean
  sizes?: Size[]
  stock?: number
}

export function ProductCard({
  id,
  name,
  price,
  discountPrice,
  image,
  company,
  size = "sm",
  hasMultipleSizes = false,
  sizes = [],
  stock = 999,
}: ProductCardProps) {
  const { toast } = useToast()
  const addItem = useCartStore((state) => state.addItem)
  const getTotalItems = useCartStore((state) => state.getTotalItems)
  const [selectedSize, setSelectedSize] = useState<Size | null>(null)
  const [showBulkOrderModal, setShowBulkOrderModal] = useState(false)
  const discount = discountPrice ? Math.round(((price - discountPrice) / price) * 100) : 0
  const isSmall = size === "sm"
  const router = useRouter()

  // Display lowest price if multiple sizes exist
  const displayPrice = hasMultipleSizes && sizes.length > 0
    ? Math.min(...sizes.map(s => s.discountPrice || s.price))
    : discountPrice || price

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()

    // Check cart limit - max 5 products
    const totalItems = getTotalItems()
    if (totalItems >= 5) {
      setShowBulkOrderModal(true)
      return
    }

    // If product has multiple sizes, require selection
    if (hasMultipleSizes && sizes.length > 0) {
      if (!selectedSize) {
        toast({
          title: "Size required",
          description: "Please select a size before adding to cart.",
          variant: "destructive",
        })
        return
      }

      addItem({
        productId: id,
        name,
        price: selectedSize.price,
        discountPrice: selectedSize.discountPrice,
        image,
        quantity: 1,
        company,
        selectedSize,
      })

      toast({
        title: "Added to cart",
        description: `${name} (${selectedSize.size}) has been added to your cart.`,
      })
      setSelectedSize(null)
    } else {
      addItem({
        productId: id,
        name,
        price,
        discountPrice,
        image,
        quantity: 1,
        company,
      })

      toast({
        title: "Added to cart",
        description: `${name} has been added to your cart.`,
      })
    }
  }

  // Image loading / fallback states
  const [imgLoaded, setImgLoaded] = useState(false)
  const [imgError, setImgError] = useState(false)

  // When there's no product image at all, immediately treat as error so fallback shows
  const hasImage = Boolean(image)
  const showFallback = !hasImage || imgError

  // Check if product is out of stock
  const isOutOfStock = hasMultipleSizes
    ? sizes.every(s => s.stock < 3)
    : stock < 3

  return (
    <motion.div
      whileHover={{ y: -5 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      <Card
        className={`group overflow-hidden border-0 bg-white w-full p-0 flex flex-col ${isSmall ? "rounded-2xl" : "rounded-3xl"} shadow-lg hover:shadow-2xl hover:shadow-amber-500/10 transition-all duration-300 relative`}
      >
        {/* Subtle gold border on hover */}
        <div className="absolute inset-0 border-2 border-transparent group-hover:border-amber-200 rounded-[inherit] transition-colors duration-300 pointer-events-none z-10" />

        <div
          onClick={() => router.push(`/shop/${company.slug}/product/${id}`)}
          onMouseEnter={() => router.prefetch(`/shop/${company.slug}/product/${id}`)}
          className="flex-1 flex flex-col no-underline cursor-pointer"
        >
          <CardContent className="p-0">
            <div className={`relative w-full ${isSmall ? "h-40" : "h-56"} bg-stone-50 overflow-hidden`}>

              {/* Actual product image (fills area) */}
              {hasImage && !imgError && (
                <div className="w-full h-full p-4 group-hover:scale-105 transition-transform duration-500 ease-out">
                  <Image
                    src={image!}
                    alt={name}
                    fill
                    className="object-contain object-center"
                    sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, (max-width: 1024px) 25vw, 20vw"
                    onLoadingComplete={() => setImgLoaded(true)}
                    onError={() => {
                      setImgError(true)
                      setImgLoaded(true)
                    }}
                    priority={false}
                  />
                </div>
              )}

              {/* Fallback / loader */}
              {(!imgLoaded || showFallback) && (
                <div className="absolute inset-0 flex items-center justify-center bg-stone-50">
                  <div className="flex flex-col items-center gap-2">
                    <div className={`${isSmall ? "w-16 h-16" : "w-24 h-24"} relative rounded-full overflow-hidden bg-white flex items-center justify-center shadow-sm border border-stone-100`}>
                      <Image
                        src="/companylogo.jpg"
                        alt="logo"
                        fill
                        className="object-contain p-2"
                        priority={false}
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Discount badge - Premium Look */}
              {discount > 0 && (
                <div className="absolute top-3 left-3 z-10">
                  <div className="bg-red-600 text-white text-[10px] font-bold px-2 py-1 rounded-full shadow-md flex items-center gap-1">
                    <span className="text-xs">{discount}%</span>
                    <span className="uppercase tracking-wider">OFF</span>
                  </div>
                </div>
              )}
            </div>
          </CardContent>

          <CardFooter className={`flex flex-col p-4 ${isSmall ? "pt-3 pb-4" : "pt-4 pb-6"} flex-1 bg-white relative`}>
            <div className="w-full flex-1 flex flex-col">
              <div className="flex justify-between items-start mb-1">
                <p className={`${isSmall ? "text-[10px]" : "text-xs"} text-amber-600 uppercase tracking-widest font-bold`}>
                  {company.name}
                </p>
                <div className="flex items-center gap-1">
                  <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                  <span className="text-[10px] font-medium text-gray-500">4.8</span>
                </div>
              </div>

              <h3
                className={`font-serif ${isSmall ? "text-sm min-h-[2.5rem]" : "text-lg min-h-[3.5rem]"} font-medium text-gray-900 group-hover:text-amber-700 transition-colors line-clamp-2 leading-snug mb-2`}
                title={name}
              >
                {name}
              </h3>
            </div>

            <div className="w-full space-y-3 mt-auto pt-3 border-t border-stone-100">
              <div className="flex items-baseline gap-2 flex-wrap">
                {(discountPrice || (hasMultipleSizes && sizes.length > 0)) ? (
                  <>
                    <span className={`${isSmall ? "text-base" : "text-xl"} font-bold text-gray-900`}>
                      ₹{Math.round(displayPrice).toLocaleString()}
                    </span>
                    <span className={`${isSmall ? "text-xs" : "text-sm"} text-gray-400 line-through decoration-gray-300`}>
                      ₹{price.toLocaleString()}
                    </span>
                  </>
                ) : (
                  <span className={`${isSmall ? "text-base" : "text-xl"} font-bold text-gray-900`}>
                    ₹{price.toLocaleString()}
                  </span>
                )}
              </div>

              {/* Size selector for multiple sizes */}
              {hasMultipleSizes && sizes.length > 0 && (
                <div className="relative">
                  <select
                    value={selectedSize ? `${selectedSize.size}-${selectedSize.quantity}` : ""}
                    onChange={(e) => {
                      if (!e.target.value) {
                        setSelectedSize(null)
                        return
                      }
                      const selected = sizes.find(
                        (s) => `${s.size}-${s.quantity}` === e.target.value
                      )
                      setSelectedSize(selected || null)
                    }}
                    className={`w-full px-3 py-2 border border-stone-200 rounded-lg text-xs bg-stone-50 focus:outline-none focus:ring-2 focus:ring-amber-200 focus:border-amber-300 appearance-none cursor-pointer ${isSmall ? "text-[10px]" : "text-xs"}`}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <option value="">Select size...</option>
                    {sizes.map((s, idx) => (
                      <option
                        key={idx}
                        value={`${s.size}-${s.quantity}`}
                        disabled={s.stock === 0}
                      >
                        {s.size} ({s.quantity}{s.unit}) - ₹{s.discountPrice ? s.discountPrice : s.price}
                      </option>
                    ))}
                  </select>
                  <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                    <ArrowRight className="w-3 h-3 text-gray-400 rotate-90" />
                  </div>
                </div>
              )}

              <Button
                className={`w-full ${isSmall ? "h-9 text-xs" : "h-11 text-sm"} font-semibold rounded-xl shadow-md hover:shadow-lg transition-all duration-300`}
                size={isSmall ? "sm" : "md"}
                onClick={handleAddToCart}
                disabled={isOutOfStock || (hasMultipleSizes && sizes.length > 0 && !selectedSize)}
                style={{
                  backgroundColor: isOutOfStock ? "#9CA3AF" : "#1F2937", // Dark gray/black for premium feel
                  color: "white"
                }}
              >
                {isOutOfStock ? (
                  "Out of Stock"
                ) : (
                  <span className="flex items-center justify-center gap-2">
                    <ShoppingCart className={`${isSmall ? "w-3 h-3" : "w-4 h-4"}`} />
                    Add to Cart
                  </span>
                )}
              </Button>
            </div>
          </CardFooter>
        </div>

        {/* Bulk Order Modal */}
        <Dialog open={showBulkOrderModal} onOpenChange={setShowBulkOrderModal}>
          <DialogContent className="max-w-md rounded-3xl">
            <DialogHeader>
              <DialogTitle className="text-2xl font-serif">Bulk Order Request</DialogTitle>
            </DialogHeader>
            <div className="space-y-6 py-4">
              <p className="text-gray-600 leading-relaxed">
                You've reached the maximum of 5 products in your cart. For larger orders, we'd love to assist you personally.
              </p>

              <div className="bg-amber-50 p-6 rounded-2xl space-y-4 border border-amber-100">
                <p className="font-semibold text-sm text-amber-900 uppercase tracking-wide">Contact Our Team</p>
                <div className="space-y-3">
                  <a
                    href="tel:+919820623835"
                    className="flex items-center gap-4 p-3 bg-white rounded-xl border border-amber-200 hover:border-amber-400 hover:shadow-md transition-all"
                  >
                    <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center text-amber-600">
                      <Phone className="w-5 h-5" />
                    </div>
                    <span className="font-medium text-gray-900">+91 9820623835</span>
                  </a>
                  <a
                    href="tel:+919819079079"
                    className="flex items-center gap-4 p-3 bg-white rounded-xl border border-amber-200 hover:border-amber-400 hover:shadow-md transition-all"
                  >
                    <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center text-amber-600">
                      <Phone className="w-5 h-5" />
                    </div>
                    <span className="font-medium text-gray-900">+91 9819079079</span>
                  </a>
                </div>
              </div>

              <div className="flex gap-3 pt-2">
                <Button
                  variant="outline"
                  className="flex-1 rounded-xl h-12"
                  onClick={() => setShowBulkOrderModal(false)}
                >
                  Continue Shopping
                </Button>
                <Button
                  className="flex-1 rounded-xl h-12 bg-amber-600 hover:bg-amber-700 text-white"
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
      </Card>
    </motion.div>
  )
}