"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, Sparkles } from "lucide-react"
import { motion } from "motion/react"

interface Blog {
  _id: string
  title: string
  slug: string
  excerpt: string
  image: string
  author: { name: string }
  company: { name: string; slug: string }
  tags: string[]
  createdAt: string
}

export default function BlogPage() {
  const [blogs, setBlogs] = useState<Blog[]>([])
  const [filteredBlogs, setFilteredBlogs] = useState<Blog[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedTag, setSelectedTag] = useState<string | null>(null)
  const [allTags, setAllTags] = useState<string[]>([])

  useEffect(() => {
    fetchBlogs()
  }, [])

  const fetchBlogs = async () => {
    try {
      const res = await fetch("/api/blogs")
      if (!res.ok) throw new Error("Failed to fetch blogs")
      const data = await res.json()
      setBlogs(data)
      setFilteredBlogs(data)

      // Extract all unique tags
      const tags = new Set<string>()
      data.forEach((blog: Blog) => {
        blog.tags?.forEach((tag) => tags.add(tag))
      })
      setAllTags(Array.from(tags))
    } catch (error) {
      console.error("Error fetching blogs:", error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    let filtered = blogs

    if (searchTerm) {
      filtered = filtered.filter(
        (blog) =>
          blog.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          blog.excerpt?.toLowerCase().includes(searchTerm.toLowerCase()),
      )
    }

    if (selectedTag) {
      filtered = filtered.filter((blog) => blog.tags?.includes(selectedTag))
    }

    setFilteredBlogs(filtered)
  }, [searchTerm, selectedTag, blogs])

  if (loading) {
    return (
      <main className="min-h-screen bg-stone-50 flex items-center justify-center">
        <p className="text-muted-foreground">Loading blogs...</p>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-stone-50">
      {/* Hero Section */}
      {/* <section className="relative bg-gradient-to-br from-amber-50 via-orange-50 to-stone-50 py-20 px-4 border-b border-amber-100">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5" />
        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <div className="inline-flex items-center gap-2 bg-amber-100/50 backdrop-blur-sm px-6 py-2 rounded-full text-sm font-medium mb-6 border border-amber-200">
              <Sparkles className="w-4 h-4 text-amber-600" />
              <span className="text-amber-800 tracking-wider uppercase">Wellness & Wisdom</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              The Golden <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-600 to-orange-600">Spice</span> Journal
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto font-light">
              Discover the ancient wisdom of turmeric, wellness tips, authentic recipes, and the science behind nature's golden treasure.
            </p>
          </motion.div>
        </div>
      </section> */}


      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[500px] -mt-16 overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <video
            autoPlay
            muted
            loop
            playsInline
            className="object-cover w-full h-full scale-105"
          >
            <source src="/blogs-hero-banner.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-b from-amber-950/80 via-amber-900/60 to-stone-50" />
        </div>

        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto text-white">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-6 py-2 rounded-full text-sm font-medium mb-8 border border-white/20"
          >
            {/* <Lightbulb className="w-4 h-4 text-yellow-300" /> */}
            <span className="tracking-wider uppercase">Wellness & Wisdom</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-7xl font-bold mb-6 tracking-tight"
          >
          </motion.h1>
            The Shuddha Soneri Haldi  <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-amber-500">Spice </span>Journal

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl text-stone-200 max-w-2xl mx-auto font-light leading-relaxed"
          >
            Discover the ancient wisdom of turmeric, wellness tips, authentic recipes, and the science behind nature's golden treasure.

          </motion.p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Search and Filters */}
        <div className="mb-8 space-y-6">
          <div className="relative max-w-2xl mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-amber-600" />
            <Input
              placeholder="Search for wellness tips, recipes, or turmeric benefits..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-12 h-12 rounded-full border-amber-200 focus:border-amber-400 focus:ring-amber-400 bg-white shadow-sm"
            />
          </div>

          {allTags.length > 0 && (
            <div className="relative">
              <div className="flex items-center gap-3 overflow-x-auto pb-2 scroll-smooth [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
                <Button
                  variant={selectedTag === null ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedTag(null)}
                  className={`
                    rounded-full px-6 py-2 font-medium transition-all whitespace-nowrap flex-shrink-0
                    ${selectedTag === null
                      ? "bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-md hover:shadow-lg"
                      : "border-amber-200 text-gray-700 hover:border-amber-400 hover:bg-amber-50"
                    }
                  `}
                >
                  All Topics
                </Button>
                {allTags.map((tag) => (
                  <Button
                    key={tag}
                    variant={selectedTag === tag ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedTag(tag)}
                    className={`
                      rounded-full px-6 py-2 font-medium transition-all whitespace-nowrap flex-shrink-0
                      ${selectedTag === tag
                        ? "bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-md hover:shadow-lg"
                        : "border-amber-200 text-gray-700 hover:border-amber-400 hover:bg-amber-50"
                      }
                    `}
                  >
                    {tag}
                  </Button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Blog Grid */}
        {filteredBlogs.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredBlogs.map((blog, index) => (
              <motion.div
                key={blog._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <Link href={`/blog/${blog.slug}`}>
                  <Card className="overflow-hidden hover:shadow-2xl transition-all duration-300 h-full border-amber-100 hover:-translate-y-2 group bg-white">
                    <div className="relative h-56 bg-gradient-to-br from-amber-100 to-orange-100 overflow-hidden">
                      {blog.image ? (
                        <Image
                          src={blog.image || "/companylogo.jpg"}
                          alt={blog.title}
                          fill
                          className="object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-amber-600">
                          <Sparkles className="w-12 h-12" />
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>

                    <CardHeader className="pb-3">
                      <h3 className="font-bold text-xl text-gray-900 line-clamp-2 group-hover:text-amber-600 transition-colors">
                        {blog.title}
                      </h3>
                      <p className="text-xs text-amber-600 font-medium mt-2">
                        {blog.company.name || "Shuddha Soneri Haldi"}
                      </p>
                    </CardHeader>

                    <CardContent className="space-y-4">
                      <p className="text-sm text-gray-600 line-clamp-3 leading-relaxed">
                        {blog.excerpt}
                      </p>

                      {blog.tags && blog.tags.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                          {blog.tags.slice(0, 3).map((tag) => (
                            <span
                              key={tag}
                              className="text-xs bg-amber-50 text-amber-700 px-3 py-1 rounded-full border border-amber-200 font-medium"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}

                      <div className="flex justify-between items-center text-xs text-gray-500 pt-3 border-t border-stone-100">
                        <span className="font-medium">{blog.author?.name}</span>
                        <span>{new Date(blog.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-amber-100 mb-4">
              <Search className="w-8 h-8 text-amber-600" />
            </div>
            <p className="text-gray-600 text-lg">No blogs found matching your criteria.</p>
            <p className="text-gray-500 text-sm mt-2">Try adjusting your search or filters</p>
          </div>
        )}
      </div>
    </main>
  )
}
