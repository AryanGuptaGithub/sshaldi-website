"use client"

import React, { useEffect, useState } from "react"
import { usePathname } from "next/navigation"
import Image, { StaticImageData } from "next/image"
import { Sparkles, ShieldCheck, Zap, TrendingDown, Phone, CheckCircle2, Leaf, Award, HeartHandshake } from "lucide-react"
import { motion } from "motion/react"

// Images
import bestPrice from "./assets/why3.webp"
import fastDelivery from "./assets/why2.webp"
import quickOrder from "./assets/why1.webp"
import rupayImage from "./assets/rupay.png"
import gpayImage from "./assets/gpay.png"
import phonePeImage from "./assets/phonepe.png"
import upiImage from "./assets/upi.png"
import mastercardImage from "./assets/mastercard.png"
import amexImage from "./assets/amex.png"
import onlineBankingImage from "./assets/onlinebanking.png"
import varifiedIcon from "./assets/verified-icon.png"

interface Company {
  _id: string
  name: string
  slug: string
}

type FeatureProps = {
  title: string
  desc: string
  image: StaticImageData
  icon: React.ReactNode
  delay: number
}

// Feature card with micro-interactions
function Feature({ title, desc, image, icon, delay }: FeatureProps) {
  const [loaded, setLoaded] = useState(false)
  const [isHovered, setIsHovered] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: delay * 0.001, duration: 0.6 }}
      className="relative bg-white rounded-3xl border border-amber-100 p-8 text-center h-full flex flex-col shadow-lg hover:shadow-2xl hover:shadow-amber-500/10 transition-all duration-500 group overflow-hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Gradient background on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-amber-50/0 via-yellow-50/0 to-amber-50/0 group-hover:from-amber-50 group-hover:via-yellow-50 group-hover:to-amber-50 transition-all duration-500 -z-10" />

      {/* Sparkle effect */}
      {isHovered && (
        <>
          <Sparkles className="absolute top-6 right-6 w-5 h-5 text-amber-400 animate-pulse" />
          <Sparkles className="absolute bottom-6 left-6 w-4 h-4 text-yellow-400 animate-pulse" style={{ animationDelay: '0.3s' }} />
        </>
      )}

      {/* Icon container with gradient */}
      <div className="flex justify-center mb-6 relative">
        <div className="relative">
          {/* Glow effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-amber-400 to-yellow-400 rounded-full blur-2xl opacity-0 group-hover:opacity-30 transition-opacity duration-500" />

          {/* Main icon circle */}
          <div className="relative bg-gradient-to-br from-amber-50 to-yellow-50 w-24 h-24 flex items-center justify-center rounded-full border border-amber-100 shadow-inner group-hover:scale-110 group-hover:rotate-3 transition-all duration-500">
            {/* Lucide icon overlay */}
            <div className="absolute -top-2 -right-2 bg-white rounded-full p-2 shadow-md border border-amber-100 text-amber-600 z-20">
              {icon}
            </div>

            <Image
              src={image}
              alt={title}
              width={56}
              height={56}
              onLoadingComplete={() => setLoaded(true)}
              className={`object-contain transition-all duration-500 relative z-10 ${loaded ? "opacity-100 scale-100" : "opacity-0 scale-75"
                }`}
            />
          </div>
        </div>
      </div>

      {/* Content */}
      <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-amber-700 transition-colors duration-300">
        {title}
      </h3>
      <p className="text-gray-600 leading-relaxed font-light">{desc}</p>
    </motion.div>
  )
}

// Payment logo with hover effect
function LogoWithLoader({ img, index }: { img: StaticImageData; index: number }) {
  const [loaded, setLoaded] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05 }}
      className="relative flex items-center justify-center p-3 bg-white rounded-xl border border-stone-100 h-14 overflow-hidden hover:border-amber-200 transition-all duration-300 hover:shadow-md"
    >
      <Image
        src={img}
        alt={`payment-${index}`}
        width={80}
        height={32}
        className={`object-contain max-h-6 transition-all duration-500 ${loaded ? "opacity-100 scale-100" : "opacity-0 scale-90"}`}
        onLoadingComplete={() => setLoaded(true)}
      />
    </motion.div>
  )
}

export default function WhyChoose() {
  const pathname = usePathname()
  const [currentCompany, setCurrentCompany] = useState<Company | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  const pathParts = pathname?.split("/") || []
  const isOnShopPage = pathParts[1] === "shop" && pathParts[2]
  const companySlug = pathParts[2]

  useEffect(() => {
    setIsLoading(true)
    if (isOnShopPage && companySlug) {
      fetch("/api/companies")
        .then((res) => res.json())
        .then((data) => {
          const current = data.find((c: Company) => c.slug === companySlug)
          if (current) setCurrentCompany(current)
        })
        .catch((err) => console.error("Error fetching companies:", err))
        .finally(() => setIsLoading(false))
    } else {
      setTimeout(() => setIsLoading(false), 600)
    }
  }, [isOnShopPage, companySlug])

  const displayName = currentCompany?.name || "sshaldi.com"

  const paymentLogos = [
    rupayImage,
    gpayImage,
    phonePeImage,
    upiImage,
    mastercardImage,
    amexImage,
    onlineBankingImage,
  ]

  if (isLoading) return null // Or a simpler loading state

  return (
    <div className="py-24 px-4 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-20 left-10 w-96 h-96 bg-amber-200/10 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-20 right-10 w-[500px] h-[500px] bg-yellow-200/10 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto">
        {/* Section title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-amber-100 text-amber-700 text-sm font-semibold mb-6 shadow-sm">
            <Award className="w-4 h-4" />
            <span>The Shuddha Soneri Haldis Difference</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 tracking-tight">
            Why Choose Us?
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto font-light">
            Experience the difference with premium quality, sustainable sourcing, and exceptional service.
          </p>
        </motion.div>

        {/* Features grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <Feature
            image={quickOrder}
            icon={<Leaf className="w-5 h-5" />}
            title="Organically Grown"
            desc="Proudly grown in our own organic farms using sustainable practices to bring you the purest, antioxidant-rich turmeric."
            delay={0}
          />
          <Feature
            image={fastDelivery}
            icon={<ShieldCheck className="w-5 h-5" />}
            title="Non-GMO Certified"
            desc="Our turmeric is strictly Non-GMO, ensuring a natural, pesticide-free product that promotes true wellness and vitality."
            delay={100}
          />
          <Feature
            image={bestPrice}
            icon={<Award className="w-5 h-5" />}
            title="Premium Quality"
            desc="Committed to delivering high-quality turmeric products, crafted to provide unparalleled purity, potency, and efficacy."
            delay={200}
          />
        </div>

        {/* Payment & Contact section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Payment methods */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative bg-white rounded-3xl border border-stone-100 p-8 shadow-xl shadow-stone-200/50 overflow-hidden"
          >
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-green-50 flex items-center justify-center text-green-600">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-lg font-bold text-gray-900">
                    Secure Payments
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <CheckCircle2 className="w-3 h-3 text-green-500" />
                    100% Payment Protection
                  </div>
                </div>
              </div>

              <div className="text-xs font-medium text-amber-700 bg-amber-50 px-4 py-2 rounded-full self-start sm:self-center">
                Verified Merchant
              </div>
            </div>

            {/* Payment logos grid */}
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-4">
              {paymentLogos.map((img, i) => (
                <LogoWithLoader key={i} img={img} index={i} />
              ))}
            </div>
          </motion.div>

          {/* Contact section */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl p-8 flex flex-col justify-center items-center text-center shadow-xl overflow-hidden text-white"
          >
            {/* Background pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            </div>

            <div className="relative z-10">
              <div className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center mx-auto mb-6 border border-white/20">
                <HeartHandshake className="w-8 h-8 text-amber-400" />
              </div>

              <h3 className="text-2xl font-bold mb-3">
                We're Here to Help
              </h3>
              <p className="text-gray-300 mb-8 max-w-xs mx-auto font-light">
                Our dedicated support team is ready to assist you with any questions.
              </p>

              <a
                href="tel:9819079079"
                className="inline-flex items-center gap-3 bg-amber-500 hover:bg-amber-600 text-white font-bold py-4 px-8 rounded-full transition-all duration-300 shadow-lg shadow-amber-500/30 hover:shadow-amber-500/50 hover:-translate-y-1"
              >
                <Phone className="w-5 h-5" />
                <span>Contact Support</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}