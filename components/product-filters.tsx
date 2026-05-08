"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Slider } from "@/components/ui/slider"
import { Filter, IndianRupee, ChevronDown, ChevronUp } from "lucide-react"
import { motion, AnimatePresence } from "motion/react"

interface ProductFiltersProps {
  onFilterChange: (filters: { priceRange?: [number, number] }) => void
}

export function ProductFilters({ onFilterChange }: ProductFiltersProps) {
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 10000])
  const [isOpen, setIsOpen] = useState(false)

  const handlePriceChange = (newRange: number[]) => {
    const range: [number, number] = [newRange[0], newRange[1]]
    setPriceRange(range)
    onFilterChange({ priceRange: range })
  }

  return (
    <>
      {/* Mobile: Collapsible Filter Button */}
      <div className="lg:hidden mb-6">
        <Button
          onClick={() => setIsOpen(!isOpen)}
          className="w-full bg-gradient-to-r from-amber-500 to-yellow-600 hover:from-amber-600 hover:to-yellow-700 text-white rounded-2xl h-14 shadow-lg shadow-amber-500/20 flex items-center justify-between"
        >
          <div className="flex items-center gap-2">
            <Filter className="w-5 h-5" />
            <span className="font-semibold">Filters</span>
          </div>
          {isOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
        </Button>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <Card className="border-0 shadow-xl shadow-amber-900/5 bg-white/95 backdrop-blur-md overflow-hidden rounded-3xl mt-4">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber-300 via-yellow-500 to-amber-300" />

                <CardContent className="space-y-6 pt-6 pb-6">
                  {/* Price Filter */}
                  <div>
                    <h3 className="font-semibold text-sm mb-4 text-gray-700 flex items-center gap-2">
                      <IndianRupee className="w-3 h-3" />
                      Price Range
                    </h3>

                    <div className="space-y-4">
                      <Slider
                        defaultValue={[0, 10000]}
                        max={10000}
                        step={100}
                        value={priceRange}
                        onValueChange={handlePriceChange}
                        className="py-4"
                      />

                      <div className="flex items-center justify-between gap-3">
                        <div className="bg-amber-50 rounded-xl px-3 py-2 border border-amber-100 flex-1">
                          <span className="text-[10px] text-amber-600 uppercase font-bold block mb-1">Min</span>
                          <div className="flex items-center text-sm font-semibold text-gray-900">
                            <span>₹</span>
                            <input
                              type="number"
                              min="0"
                              max={priceRange[1]}
                              value={priceRange[0]}
                              onChange={(e) => handlePriceChange([Number(e.target.value), priceRange[1]])}
                              className="w-full bg-transparent outline-none ml-1"
                            />
                          </div>
                        </div>

                        <div className="text-gray-300">-</div>

                        <div className="bg-amber-50 rounded-xl px-3 py-2 border border-amber-100 flex-1">
                          <span className="text-[10px] text-amber-600 uppercase font-bold block mb-1">Max</span>
                          <div className="flex items-center text-sm font-semibold text-gray-900">
                            <span>₹</span>
                            <input
                              type="number"
                              min={priceRange[0]}
                              max="10000"
                              value={priceRange[1]}
                              onChange={(e) => handlePriceChange([priceRange[0], Number(e.target.value)])}
                              className="w-full bg-transparent outline-none ml-1"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Desktop: Always Visible Sidebar */}
      <Card className="hidden lg:block border-0 shadow-xl shadow-amber-900/5 bg-white/80 backdrop-blur-md sticky top-24 overflow-hidden rounded-3xl">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber-300 via-yellow-500 to-amber-300" />

        <CardHeader className="pb-4 border-b border-amber-100/50">
          <CardTitle className="text-lg font-serif flex items-center gap-2 text-amber-900">
            <Filter className="w-4 h-4" />
            Refine Selection
          </CardTitle>
        </CardHeader>

        <CardContent className="space-y-8 pt-6">
          {/* Price Filter */}
          <div>
            <h3 className="font-semibold text-sm mb-6 text-gray-700 flex items-center gap-2">
              <IndianRupee className="w-3 h-3" />
              Price Range
            </h3>

            <div className="space-y-6">
              <Slider
                defaultValue={[0, 10000]}
                max={10000}
                step={100}
                value={priceRange}
                onValueChange={handlePriceChange}
                className="py-4"
              />

              <div className="flex items-center justify-between gap-4">
                <div className="bg-amber-50 rounded-xl px-3 py-2 border border-amber-100 flex-1">
                  <span className="text-[10px] text-amber-600 uppercase font-bold block mb-1">Min</span>
                  <div className="flex items-center text-sm font-semibold text-gray-900">
                    <span>₹</span>
                    <input
                      type="number"
                      min="0"
                      max={priceRange[1]}
                      value={priceRange[0]}
                      onChange={(e) => handlePriceChange([Number(e.target.value), priceRange[1]])}
                      className="w-full bg-transparent outline-none ml-1"
                    />
                  </div>
                </div>

                <div className="text-gray-300">-</div>

                <div className="bg-amber-50 rounded-xl px-3 py-2 border border-amber-100 flex-1">
                  <span className="text-[10px] text-amber-600 uppercase font-bold block mb-1">Max</span>
                  <div className="flex items-center text-sm font-semibold text-gray-900">
                    <span>₹</span>
                    <input
                      type="number"
                      min={priceRange[0]}
                      max="10000"
                      value={priceRange[1]}
                      onChange={(e) => handlePriceChange([priceRange[0], Number(e.target.value)])}
                      className="w-full bg-transparent outline-none ml-1"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Additional Info / Decoration */}
          <div className="pt-4 border-t border-amber-100/50 text-center">
            <p className="text-xs text-amber-700/60 font-medium italic">
              "Purest Haldi for a healthier you"
            </p>
          </div>
        </CardContent>
      </Card>
    </>
  )
}
