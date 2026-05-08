"use client"

import { useState, useEffect, useRef } from "react"
import Image from "next/image"
import { useRouter } from "next/navigation"
import { ChevronLeft, ChevronRight, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { motion, AnimatePresence } from "motion/react"

interface CarouselImage {
  _id: string
  url: string
  title?: string
  description?: string
}

interface HomeCarouselProps {
  images?: CarouselImage[]
}

const staticImages: CarouselImage[] = [
  { _id: "1", url: "/1.jpg" },
  { _id: "2", url: "/2.jpg" },
  { _id: "3", url: "/3.jpg" },
  { _id: "4", url: "/4.jpg" },
]

export function HomeCarousel({ images }: HomeCarouselProps) {
  const carouselImages = images || staticImages
  const [currentIndex, setCurrentIndex] = useState(0)
  const [autoPlay, setAutoPlay] = useState(true)
  const [isHovered, setIsHovered] = useState(false)
  const router = useRouter()
  const containerRef = useRef<HTMLDivElement>(null)

  // Handle auto play
  useEffect(() => {
    if (!autoPlay || carouselImages.length === 0) return
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % carouselImages.length)
    }, 6000) // Slightly longer duration for cinematic feel
    return () => clearInterval(interval)
  }, [autoPlay, carouselImages.length])

  if (!carouselImages || carouselImages.length === 0) return null

  const goToPrevious = () => {
    setAutoPlay(false)
    setCurrentIndex((prev) => (prev - 1 + carouselImages.length) % carouselImages.length)
  }

  const goToNext = () => {
    setAutoPlay(false)
    setCurrentIndex((prev) => (prev + 1) % carouselImages.length)
  }

  const handleImageClick = (index: number) => {
    if (index === 0 || index === 1) {
      router.push("/shop/")
    }
  }

  return (
    <div
      ref={containerRef}
      className="relative w-full overflow-hidden mb-12 group"
      onMouseEnter={() => {
        setAutoPlay(false)
        setIsHovered(true)
      }}
      onMouseLeave={() => {
        setAutoPlay(true)
        setIsHovered(false)
      }}
      tabIndex={0}
      aria-roledescription="carousel"
    >
      {/* Decorative top border */}
      <div className="h-1 bg-gradient-to-r from-transparent via-amber-500 to-transparent mb-8 opacity-50" />

      {/* Main carousel container */}
      <div
        className="relative w-full rounded-[2rem] overflow-hidden shadow-2xl shadow-amber-900/20"
        style={{
          aspectRatio: "2250 / 850",
        }}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="absolute inset-0 w-full h-full cursor-pointer"
            onClick={() => handleImageClick(currentIndex)}
          >
            {carouselImages[currentIndex].url.startsWith("data:") ? (
              <img
                src={carouselImages[currentIndex].url}
                alt={carouselImages[currentIndex].title || "Carousel image"}
                className="w-full h-full object-cover object-center"
              />
            ) : (
              <Image
                src={carouselImages[currentIndex].url}
                alt={carouselImages[currentIndex].title || "Carousel image"}
                fill
                className="object-cover object-center"
                priority
                quality={95}
                unoptimized={carouselImages[currentIndex].url.startsWith('/')}
              />
            )}

            {/* Cinematic Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/10" />

            {/* Text Content */}
            {(carouselImages[currentIndex].title || carouselImages[currentIndex].description) && (
              <div className="absolute inset-0 flex items-end pb-12 sm:pb-16 pl-8 sm:pl-16 pointer-events-none">
                <div className="max-w-3xl">
                  {carouselImages[currentIndex].title && (
                    <motion.h3
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.3, duration: 0.8 }}
                      className="text-3xl sm:text-5xl md:text-6xl font-bold mb-4 text-white drop-shadow-lg"
                    >
                      {carouselImages[currentIndex].title}
                    </motion.h3>
                  )}
                  {carouselImages[currentIndex].description && (
                    <motion.p
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.5, duration: 0.8 }}
                      className="text-lg sm:text-xl text-white/90 font-light leading-relaxed drop-shadow-md"
                    >
                      {carouselImages[currentIndex].description}
                    </motion.p>
                  )}
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Navigation buttons - Minimal & Elegant */}
        {carouselImages.length > 1 && (
          <>
            <Button
              variant="ghost"
              size="icon"
              className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 w-14 h-14 rounded-full bg-black/20 backdrop-blur-md hover:bg-black/40 text-white border border-white/10 opacity-0 group-hover:opacity-100 transition-all duration-500 hover:scale-110"
              onClick={goToPrevious}
              aria-label="Previous slide"
            >
              <ChevronLeft className="w-8 h-8" />
            </Button>

            <Button
              variant="ghost"
              size="icon"
              className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 w-14 h-14 rounded-full bg-black/20 backdrop-blur-md hover:bg-black/40 text-white border border-white/10 opacity-0 group-hover:opacity-100 transition-all duration-500 hover:scale-110"
              onClick={goToNext}
              aria-label="Next slide"
            >
              <ChevronRight className="w-8 h-8" />
            </Button>
          </>
        )}

        {/* Enhanced dots indicator */}
        {carouselImages.length > 1 && (
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-3 z-20">
            {carouselImages.map((_, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setAutoPlay(false)
                  setCurrentIndex(idx)
                }}
                aria-label={`Go to slide ${idx + 1}`}
                className={`relative transition-all duration-500 rounded-full overflow-hidden ${idx === currentIndex ? "w-12 h-1.5" : "w-1.5 h-1.5 hover:w-3"
                  }`}
              >
                <div
                  className={`absolute inset-0 w-full h-full transition-colors duration-500 ${idx === currentIndex ? "bg-white" : "bg-white/50 hover:bg-white/80"
                    }`}
                />
                {idx === currentIndex && (
                  <motion.div
                    layoutId="activeSlide"
                    className="absolute inset-0 bg-amber-400"
                    transition={{ duration: 0.5 }}
                  />
                )}
              </button>
            ))}
          </div>
        )}

        {/* Progress bar for autoplay */}
        {autoPlay && (
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/10 z-20">
            <motion.div
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: 6, ease: "linear", repeat: Infinity }}
              className="h-full bg-amber-400"
            />
          </div>
        )}
      </div>

      {/* Decorative bottom border */}
      <div className="h-1 bg-gradient-to-r from-transparent via-amber-500 to-transparent mt-8 opacity-50" />
    </div>
  )
}