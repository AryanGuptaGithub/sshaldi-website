"use client"

import { useEffect, useState } from "react"
import { ProductCard } from "@/components/product-card"
import { ProductFilters } from "@/components/product-filters"
import { Button } from "@/components/ui/button"
import { motion } from "motion/react"
import { Sparkles, Search } from "lucide-react"

interface Product {
  _id: string
  name: string
  price: number
  discountPrice?: number
  image: string
  company: { name: string; slug: string }
}

export default function ShopPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [page, setPage] = useState(1)
  const [filters, setFilters] = useState({ priceRange: [0, 10000] as [number, number] })

  // Fetch products
  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true)
      try {
        const params = new URLSearchParams()
        params.append("page", page.toString())
        params.append("limit", "12")

        const res = await fetch(`/api/products?${params}`)
        const data = await res.json()

        let fetchedProducts = data.products || []

        // Apply price filter client-side
        if (filters.priceRange) {
          fetchedProducts = fetchedProducts.filter((p: Product) => {
            const price = p.discountPrice || p.price
            return price >= filters.priceRange[0] && price <= filters.priceRange[1]
          })
        }

        setProducts(fetchedProducts)
      } catch (error) {
        console.error("Error fetching products:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()
  }, [page, filters])

  return (
    <main className="min-h-screen bg-stone-50 selection:bg-amber-200 selection:text-amber-900">

      {/* Premium Hero Section */}
      <section className="relative h-[40vh] min-h-[400px] overflow-hidden flex items-center justify-center">
        {/* Background Video */}
        <div className="absolute inset-0 z-0">
          <video
            autoPlay
            muted
            loop
            playsInline
            className="object-cover w-full h-full opacity-60"
          >
            <source src="/Turmeric-haldi-1.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-r from-amber-950/80 to-amber-900/80 mix-blend-multiply" />
        </div>

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-amber-200 text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4" />
              <span>Premium Collection</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight font-serif">
              The Golden <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 to-yellow-400">Standard</span>
            </h1>

            <p className="text-lg md:text-xl text-amber-100/80 font-light leading-relaxed max-w-2xl mx-auto">
              Discover our curated selection of premium turmeric products, ethically sourced and scientifically formulated for your well-being.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">

          {/* Sidebar Filters */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <ProductFilters onFilterChange={setFilters} />
            </motion.div>
          </div>

          {/* Products Grid */}
          <div className="lg:col-span-3">
            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {[1, 2, 3, 4, 5, 6].map((n) => (
                  <div key={n} className="h-[400px] rounded-3xl bg-gray-200 animate-pulse" />
                ))}
              </div>
            ) : products.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-96 text-center bg-white rounded-3xl border border-stone-100 shadow-sm p-8">
                <div className="w-16 h-16 bg-stone-100 rounded-full flex items-center justify-center mb-4">
                  <Search className="w-8 h-8 text-stone-400" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">No products found</h3>
                <p className="text-gray-500 max-w-xs mx-auto">
                  Try adjusting your price range to find what you're looking for.
                </p>
                <Button
                  variant="link"
                  onClick={() => setFilters({ priceRange: [0, 10000] })}
                  className="mt-4 text-amber-600"
                >
                  Clear Filters
                </Button>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between mb-8">
                  <p className="text-stone-500 font-medium">
                    Showing <span className="text-gray-900 font-bold">{products.length}</span> results
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
                  {products.map((product, idx) => (
                    <motion.div
                      key={product._id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.05 }}
                    >
                      <ProductCard
                        id={product._id}
                        name={product.name}
                        price={product.price}
                        discountPrice={product.discountPrice}
                        image={product.image}
                        company={product.company}
                        size="md"
                      />
                    </motion.div>
                  ))}
                </div>

                {/* Pagination */}
                <div className="flex justify-center gap-4">
                  <Button
                    variant="outline"
                    onClick={() => setPage(Math.max(1, page - 1))}
                    disabled={page === 1}
                    className="rounded-full px-6 hover:bg-amber-50 hover:text-amber-700 hover:border-amber-200 transition-colors"
                  >
                    Previous
                  </Button>
                  <div className="flex items-center px-4 font-medium text-gray-900 bg-white rounded-full shadow-sm border border-stone-100">
                    Page {page}
                  </div>
                  <Button
                    variant="outline"
                    onClick={() => setPage(page + 1)}
                    className="rounded-full px-6 hover:bg-amber-50 hover:text-amber-700 hover:border-amber-200 transition-colors"
                  >
                    Next
                  </Button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </main>
  )
}
