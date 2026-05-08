"use client"

import React from "react"
import { Sparkles, Award, Shield, Heart, Users, Microscope, Globe, Target } from "lucide-react"

const values = [
  {
    icon: Microscope,
    title: "Pure & Verified Quality",
    description: "Every batch of Shuddha Soneri Haldi is lab-tested for purity, potency, and safety—ensuring authentic, chemical-free turmeric."
  },
  {
    icon: Shield,
    title: "Naturally Safe",
    description: "Our haldi is grown and processed without harmful additives, pesticides, or artificial colors to protect your health."
  },
  {
    icon: Heart,
    title: "Tradition Meets Care",
    description: "We honor Ayurvedic wisdom while ensuring you receive the highest-quality haldi for your wellness and daily rituals."
  },
  {
    icon: Award,
    title: "Premium Quality Commitment",
    description: "Sourced from India’s finest turmeric farms and processed using modern hygienic methods for unmatched purity."
  }
]

const milestones = [
  {
    year: "Founded",
    title: "A Legacy Rooted in Purity",
    description: "Shuddha Soneri Haldi was founded with a mission to bring authentic, unadulterated turmeric directly from farmers to your home."
  },
  {
    year: "Growth",
    title: "Empowering Farmers",
    description: "We partnered with ethical farmers across India to ensure fair trade, sustainable farming, and the highest-quality haldi crops."
  },
  {
    year: "Innovation",
    title: "Modern Processing, Ancient Benefits",
    description: "Our haldi is ground in controlled environments preserving aroma, color, and curcumin potency—while remaining 100% natural."
  },
  {
    year: "Today",
    title: "India’s Trusted Turmeric Brand",
    description: "Recognized for delivering pure, golden, chemical-free haldi trusted in kitchens, skincare, wellness rituals, and pooja purity."
  }
]

const features = [
  {
    icon: Globe,
    title: "Ethically Sourced",
    description: "Direct partnerships with farmers ensure fairness and unmatched product quality."
  },
  {
    icon: Users,
    title: "Ayurvedic Expertise",
    description: "Formulated with guidance from Ayurveda experts for maximum health benefits."
  },
  {
    icon: Target,
    title: "High Curcumin Content",
    description: "Our turmeric is naturally rich in curcumin for healing, immunity, and glow."
  },
  {
    icon: Sparkles,
    title: "Pure, Rich Color & Aroma",
    description: "Experience the authentic golden fragrance and deep natural color of real haldi."
  }
]

export default function AboutUs() {
  return (
    <section className="bg-gradient-to-b from-white to-neutral-50">

      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-900 py-24 px-6">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-96 h-96 bg-[#B18D0C] rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#B18D0C] rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-5xl mx-auto text-center relative z-10">
          <div className="inline-block bg-[#B18D0C]/20 px-6 py-2 rounded-full text-[#B18D0C] font-semibold mb-6">
            India’s Purest Turmeric Brand
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight">
            Redefining <span className="text-[#B18D0C]">Purity</span> with Turmeric
          </h1>
          <p className="text-neutral-300 text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed">
            Bringing you authentic, chemical-free, golden turmeric—crafted with tradition, purity, and care.
          </p>
        </div>
      </div>

      {/* Mission Statement */}
      <div className="max-w-6xl mx-auto px-6 -mt-16 relative z-10 mb-24">
        <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 border border-neutral-100">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="bg-[#B18D0C]/10 p-4 rounded-2xl">
              <Sparkles className="w-10 h-10 text-[#B18D0C]" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-900">Our Mission</h2>
          </div>
          <p className="text-neutral-700 text-lg md:text-xl leading-relaxed text-center max-w-4xl mx-auto">
            At Shuddha Soneri Haldi, our mission is to deliver the purest, unadulterated turmeric directly from trusted Indian farms.
            We ensure the highest curcumin levels, natural color, and authentic aroma without artificial additives.
            Our aim is to preserve the essence of India’s traditional haldi, supporting both wellness and culture.
          </p>
        </div>
      </div>

      {/* Story Section */}
      <div className="max-w-7xl mx-auto px-6 py-16 mb-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-neutral-900 mb-6">
              The Shuddha Soneri Haldi <span className="text-[#B18D0C]">Story</span>
            </h2>
            <div className="space-y-6 text-neutral-700 text-lg leading-relaxed">
              <p>
                The journey of Shuddha Soneri Haldi began with one simple goal: restore the purity of turmeric in Indian homes.
              </p>
              <p>
                As turmeric became commercialized, adulteration spread. Our founders saw the need for genuinely pure, golden, high-curcumin haldi—exactly how it should be.
              </p>
              <p>
                We work directly with ethical farmers, ensuring each root is grown naturally and processed under strict hygienic, chemical-free conditions.
              </p>
              <p className="font-semibold text-neutral-900">
                Today, Shuddha Soneri Haldi stands as a symbol of authenticity—trusted for cooking, skincare, rituals, and wellness.
              </p>
            </div>
          </div>

          {/* Image */}
          <div className="relative w-full max-w-3xl mx-auto">
            <div className="aspect-[4/3] rounded-3xl bg-gradient-to-br from-[#B18D0C]/20 to-neutral-100 flex items-center justify-center overflow-hidden shadow-2xl">
              <img
                src="/about-us.webp"
                alt="Turmeric Processing"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-t from-neutral-900/50 to-transparent"></div>
              <div className="absolute bottom-8 left-8 right-8 rounded-b-3xl">
                <p className="text-white text-xl sm:text-2xl font-semibold">
                  Pure. Authentic. Golden.
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Core Values */}
      <div className="bg-neutral-900 py-24 px-6 mb-24">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Our Core <span className="text-[#B18D0C]">Values</span>
            </h2>
            <p className="text-neutral-300 text-xl max-w-3xl mx-auto">
              The principles that define our purity, our purpose, and our promise.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, idx) => {
              const Icon = value.icon
              return (
                <div
                  key={idx}
                  className="bg-neutral-800 rounded-2xl p-8 hover:bg-neutral-750 transition-all duration-300 border border-neutral-700 hover:border-[#B18D0C] group"
                >
                  <div className="bg-[#B18D0C]/10 p-4 rounded-xl inline-block mb-6 group-hover:bg-[#B18D0C]/20 transition-colors">
                    <Icon className="w-8 h-8 text-[#B18D0C]" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">{value.title}</h3>
                  <p className="text-neutral-400 leading-relaxed">{value.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Journey Timeline */}
      <div className="max-w-6xl mx-auto px-6 py-16 mb-24">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-neutral-900 mb-6">
            Our <span className="text-[#B18D0C]">Journey</span>
          </h2>
          <p className="text-neutral-600 text-xl max-w-3xl mx-auto">
            From ancient tradition to modern purity, our story is rooted in trust and authenticity.
          </p>
        </div>

        <div className="space-y-12">
          {milestones.map((milestone, idx) => (
            <div
              key={idx}
              className="relative pl-8 md:pl-16 border-l-4 border-[#B18D0C]"
            >
              <div className="absolute left-0 -translate-x-1/2 bg-[#B18D0C] text-white w-12 h-12 rounded-full flex items-center justify-center font-bold shadow-lg">
                {idx + 1}
              </div>
              <div className="bg-white rounded-2xl p-8 shadow-lg border border-neutral-100 hover:shadow-xl transition-all">
                <div className="text-[#B18D0C] font-bold text-sm mb-2">{milestone.year}</div>
                <h3 className="text-2xl font-bold text-neutral-900 mb-3">{milestone.title}</h3>
                <p className="text-neutral-700 leading-relaxed text-lg">{milestone.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Features Grid */}
      <div className="bg-gradient-to-br from-neutral-50 to-white py-24 px-6 mb-24">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-neutral-900 mb-6">
              Why Choose <span className="text-[#B18D0C]">Shuddha Soneri Haldi</span>
            </h2>
            <p className="text-neutral-600 text-xl max-w-3xl mx-auto">
              The golden purity your family deserves.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, idx) => {
              const Icon = feature.icon
              return (
                <div
                  key={idx}
                  className="bg-white rounded-2xl p-8 shadow-lg border border-neutral-100 hover:shadow-xl transition-all text-center group hover:border-[#B18D0C]"
                >
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-[#B18D0C]/10 rounded-2xl mb-6 group-hover:bg-[#B18D0C]/20 transition-colors">
                    <Icon className="w-8 h-8 text-[#B18D0C]" />
                  </div>
                  <h3 className="text-xl font-bold text-neutral-900 mb-3">{feature.title}</h3>
                  <p className="text-neutral-600 leading-relaxed">{feature.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Product Categories Highlight */}
      <div className="max-w-7xl mx-auto px-6 py-16 mb-24">
        <div className="bg-gradient-to-r from-[#B18D0C] to-[#8A6A09] rounded-3xl p-12 md:p-16 text-center text-white shadow-2xl">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Discover the Power of Pure Turmeric
          </h2>
          <p className="text-xl text-neutral-100 mb-12 max-w-3xl mx-auto">
            From daily cooking to skincare and wellness—Shuddha Soneri Haldi is trusted for its purity, aroma, and high-curcumin richness.
          </p>

          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
              <h3 className="font-bold text-lg mb-2">Cooking Grade Haldi</h3>
              <p className="text-sm text-neutral-200">Pure, fragrant, chemical-free</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
              <h3 className="font-bold text-lg mb-2">Skincare Haldi</h3>
              <p className="text-sm text-neutral-200">Natural glow & healing</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
              <h3 className="font-bold text-lg mb-2">Pooja & Ritual Haldi</h3>
              <p className="text-sm text-neutral-200">Auspicious & pure</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
              <h3 className="font-bold text-lg mb-2">Wellness Haldi</h3>
              <p className="text-sm text-neutral-200">Immunity & detox</p>
            </div>
          </div>
        </div>
      </div>

      {/* Contact CTA */}
      <div className="max-w-6xl mx-auto px-6 pb-24">
        <div className="bg-neutral-900 rounded-3xl p-12 md:p-16 text-center relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 right-0 w-96 h-96 bg-[#B18D0C] rounded-full blur-3xl"></div>
          </div>
          <div className="relative z-10">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to Bring Home Pure Golden Haldi?
            </h2>
            <p className="text-neutral-300 text-xl mb-10 max-w-2xl mx-auto">
              Taste, feel, and experience the richness of 100% authentic turmeric—trusted across India.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/"
                className="inline-block bg-[#B18D0C] hover:bg-[#8A6A09] text-white font-bold py-4 px-10 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl text-lg"
              >
                Shop Now
              </a>
              <a
                href="/contact-us"
                className="inline-block bg-white hover:bg-neutral-100 text-neutral-900 font-bold py-4 px-10 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl text-lg"
              >
                Contact Us
              </a>
            </div>
          </div>
        </div>
      </div>

    </section>
  )
}
