"use client"

import React from "react"
import { Mail, Phone, MapPin, Clock } from "lucide-react"

export default function ContactUs() {
  return (
    <section className="bg-gradient-to-b from-neutral-50 to-white min-h-screen">

      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-900 py-20 px-6">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-[#B18D0C] rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#B18D0C] rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 tracking-tight">
            Contact <span className="text-[#B18D0C]">Shudh Soneri Haldi</span>
          </h1>
          <p className="text-neutral-300 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            We're here to assist you with premium, authentic, and lab-tested turmeric products sourced directly from trusted Indian farms.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-16 md:py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-start">

          {/* Contact Information Cards */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-neutral-100">
              <div className="flex items-start gap-4">
                <div className="bg-[#B18D0C]/10 p-4 rounded-xl">
                  <MapPin className="w-6 h-6 text-[#B18D0C]" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-neutral-900 mb-2">Visit Our Office</h3>
                  <address className="not-italic text-neutral-600 leading-relaxed">
                    Healthcare Medical Center, S-55,<br />
                    Whispering Palms Shopping Center,<br />
                    Akurli road, Lokhandwala Township,<br />
                    Kandivali (E), Mumbai - 400101
                  </address>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-neutral-100">
              <div className="flex items-start gap-4">
                <div className="bg-[#B18D0C]/10 p-4 rounded-xl">
                  <Phone className="w-6 h-6 text-[#B18D0C]" />
                </div>
                <div className="w-full">
                  <h3 className="text-xl font-semibold text-neutral-900 mb-3">Call Us</h3>

                  <div className="space-y-2">
                    <div>
                      <p className="text-sm text-neutral-500 mb-1">Mobile</p>
                      <a href="tel:+919819079079" className="text-lg text-neutral-800 hover:text-[#B18D0C] transition-colors font-medium">
                        +91 9819079079
                      </a>
                    </div>

                    <div className="pt-2">
                      <p className="text-sm text-neutral-500 mb-1">Office</p>
                      <a href="tel:+919820623835" className="text-lg text-neutral-800 hover:text-[#B18D0C] transition-colors font-medium">
                        +91 9820623835
                      </a>
                    </div>
                  </div>

                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-neutral-100">
              <div className="flex items-start gap-4">
                <div className="bg-[#B18D0C]/10 p-4 rounded-xl">
                  <Mail className="w-6 h-6 text-[#B18D0C]" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-neutral-900 mb-2">Email Us</h3>
                  <a href="mailto:sshaldi.in@gmail.com" className="text-lg text-neutral-800 hover:text-[#B18D0C] transition-colors font-medium">
                    sshaldi.in@gmail.com
                  </a>
                  <p className="text-sm text-neutral-500 mt-2">
                    We'll respond within 24 hours
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-[#B18D0C] to-[#8A6A09] rounded-2xl p-8 shadow-lg text-white">
              <div className="flex items-start gap-4">
                <div className="bg-white/20 p-4 rounded-xl">
                  <Clock className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Business Hours</h3>
                  <div className="space-y-1 text-neutral-100">
                    <p>Monday - Saturday: 10:00 AM - 7:00 PM</p>
                    <p>Sunday: Closed</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Map Section */}
          <div className="lg:sticky lg:top-8">
            <div className="bg-white rounded-2xl overflow-hidden shadow-xl border border-neutral-100">
              <div className="p-6 bg-neutral-900">
                <h3 className="text-2xl font-semibold text-white">Find Us Here</h3>
                <p className="text-neutral-300 mt-2">Visit our location to know more about our turmeric sourcing & packaging.</p>
              </div>

              <iframe
                loading="lazy"
                src="https://maps.google.com/maps?q=Healthcare%20Medical%20Center%2C%20S-95%2C%20whispering%20plains%2C%20shopping%20Corner%2C%20Mumbra%2C%20Kandiwali%20road%2C%20Kandivali%20%28E%29%2C%20Mumbai%20Maharashtra%20India%2C%20400101&t=m&z=16&output=embed&iwloc=near"
                title="Healthcare Medical Center Location"
                aria-label="Healthcare Medical Center, S-55, Whispering Palms Shopping Center, Akurli road,Lokhandwala Township, Kandivali (E), Mumbai, Maharashtra, 400101"
                className="w-full h-[500px] border-0"
                allowFullScreen
              ></iframe>
            </div>

            {/* CTA Section */}
            <div className="mt-8 bg-neutral-50 rounded-2xl p-8 border border-neutral-200">
              <h4 className="text-xl font-semibold text-neutral-900 mb-3">Need Assistance?</h4>
              <p className="text-neutral-600 mb-6">
                Our team is here to help you with product details, bulk orders, and sourcing-related questions.
              </p>
              <a
                href="tel:+919819079079"
                className="inline-block w-full text-center bg-[#B18D0C] hover:bg-[#8A6A09] text-white font-semibold py-4 px-6 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                Call Now
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Brand Promise Section */}
      <div className="bg-neutral-900 py-16 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-3xl font-bold text-white mb-4">
            India’s Purest <span className="text-[#B18D0C]">Turmeric</span>
          </h3>
          <p className="text-neutral-300 text-lg leading-relaxed">
            Shudh Soneri Haldi brings you naturally sourced, high-quality turmeric — farm-fresh, authentic, and processed with utmost purity.
          </p>
        </div>
      </div>

    </section>
  )
}
