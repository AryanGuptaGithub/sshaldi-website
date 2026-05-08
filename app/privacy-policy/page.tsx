"use client"

import React, { useState } from "react"
import { Shield, Eye, Lock, UserCheck, Cookie, Mail } from "lucide-react"

const privacySections = [
  {
    id: 1,
    title: "Information We Collect",
    icon: Eye,
    content: `When you visit sshaldi.com, we collect certain information about your device, your interaction with our site, and information necessary to process your purchases.

Device Information: We collect browser version, IP address, time zone, cookie information, what products you view, search terms, and how you interact with our site.

Order Information: We collect your name, billing address, shipping address, payment details (including credit card information), email address, and phone number to deliver your turmeric-based products safely.

Customer Support Information: When you contact us regarding our haldi products, we collect the details you share so we can assist you better.`
  },
  {
    id: 2,
    title: "How We Use Your Information",
    icon: UserCheck,
    content: `We use your personal information to provide our services to you, which includes offering products for sale, processing payments, ensuring smooth delivery, and keeping you up to date with new turmeric-based products.

Purpose of Collection:
• To load the site accurately and analyze usage
• To provide products and fulfill your orders
• To process payments and arrange shipping
• To communicate with you and provide customer support
• To screen orders for risk or fraud
• To update you about new haldi/turmeric products when aligned with your preferences`
  },
  {
    id: 3,
    title: "Sharing Your Information",
    icon: Lock,
    content: `We share your personal information with third-party service providers to help deliver our services.

We use WooCommerce to manage our online store. Information may be shared when required by law, in response to legal requests, or to protect our rights.

We do not sell your personal information. Your privacy is important to us as we work to deliver pure, high-quality turmeric products with honesty and transparency.`
  },
  {
    id: 4,
    title: "Cookies & Tracking",
    icon: Cookie,
    content: `A cookie is a small data file stored on your device when you visit our site. Cookies help improve your browsing experience and support site functionality.

We use functional, performance, and advertising cookies. Cookies allow the website to remember your preferences and actions.

Session cookies last until you stop browsing; persistent cookies may last from 30 minutes to two years. You can manage cookies through your browser settings, but disabling them may affect site performance.

We use Google Analytics to understand customer behavior. You can opt-out at: https://tools.google.com/dlpage/gaoptout`
  },
  {
    id: 5,
    title: "Data Retention & Security",
    icon: Shield,
    content: `When you place an order on our site, we retain your information for our records unless you request its deletion.

We prioritize the security of your data and implement necessary measures to protect your personal information. Sensitive payment information is always encrypted during online transmission.

However, no method of digital transmission is 100% secure. While we do our best, we cannot guarantee absolute security.`
  },
  {
    id: 6,
    title: "Your Rights & Choices",
    icon: UserCheck,
    content: `You have the right to:
• Access the personal information we hold
• Request corrections to inaccurate data
• Request deletion of your information
• Object to or restrict processing
• Withdraw consent at any time

To exercise these rights or ask questions about our privacy practices, please email us at care@sshaldi.com

If you are dissatisfied with our response, you may lodge a complaint with your local data protection authority.`
  }
]

export default function PrivacyPolicy() {
  const [activeTab, setActiveTab] = useState(1)

  return (
    <section className="bg-gradient-to-b from-neutral-50 to-white min-h-screen">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-900 py-20 px-6">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-[#B18D0C] rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#B18D0C] rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-[#B18D0C]/20 rounded-2xl mb-6">
            <Shield className="w-10 h-10 text-[#B18D0C]" />
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 tracking-tight">
            Privacy <span className="text-[#B18D0C]">Policy</span>
          </h1>
          <p className="text-neutral-300 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            Your privacy is important to us. Learn how we collect, use, and protect your information when you shop for our pure, authentic turmeric-based products.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-6 py-16 md:py-24">
        {/* Trust Badge */}
        <div className="bg-gradient-to-r from-[#B18D0C]/10 to-[#B18D0C]/5 border-l-4 border-[#B18D0C] rounded-r-xl p-6 mb-12">
          <div className="flex items-start gap-4">
            <Lock className="w-6 h-6 text-[#B18D0C] flex-shrink-0 mt-1" />
            <div>
              <h3 className="text-lg font-semibold text-neutral-900 mb-2">Your Data is Protected</h3>
              <p className="text-neutral-700 leading-relaxed">
                At sshaldi, we are committed to protecting your personal information with complete transparency. We only collect the information necessary to provide you with a smooth shopping experience and deliver our pure, high-quality turmeric products.
              </p>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="mb-12 overflow-x-auto">
          <div className="flex gap-2 min-w-max pb-4">
            {privacySections.map((section) => {
              const Icon = section.icon
              return (
                <button
                  key={section.id}
                  onClick={() => setActiveTab(section.id)}
                  className={`flex items-center gap-3 px-6 py-4 rounded-xl font-semibold transition-all duration-300 whitespace-nowrap ${activeTab === section.id
                    ? 'bg-[#B18D0C] text-white shadow-lg'
                    : 'bg-white text-neutral-700 hover:bg-neutral-50 shadow-md'
                    }`}
                >
                  <Icon className="w-5 h-5" />
                  {section.title}
                </button>
              )
            })}
          </div>
        </div>

        {/* Content Display */}
        <div className="bg-white rounded-2xl shadow-xl border border-neutral-100 p-8 md:p-12">
          {privacySections.map((section) => {
            const Icon = section.icon
            if (section.id === activeTab) {
              return (
                <div key={section.id} className="animate-fadeIn">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="bg-[#B18D0C]/10 p-4 rounded-xl">
                      <Icon className="w-8 h-8 text-[#B18D0C]" />
                    </div>
                    <h2 className="text-3xl font-bold text-neutral-900">{section.title}</h2>
                  </div>
                  <div className="prose prose-lg max-w-none">
                    <p className="text-neutral-700 leading-relaxed whitespace-pre-line">
                      {section.content}
                    </p>
                  </div>
                </div>
              )
            }
            return null
          })}
        </div>

        {/* Contact Section */}
        <div className="mt-16 grid md:grid-cols-2 gap-8">
          <div className="bg-neutral-900 rounded-2xl p-8 text-white">
            <Mail className="w-12 h-12 text-[#B18D0C] mb-4" />
            <h3 className="text-2xl font-bold mb-4">Have Privacy Questions?</h3>
            <p className="text-neutral-300 mb-6">
              Contact us for any privacy-related inquiries or to exercise your data rights.
            </p>
            <a
              href="mailto:care@sshaldi.com"
              className="inline-block bg-[#B18D0C] hover:bg-[#8A6A09] text-white font-semibold py-3 px-6 rounded-xl transition-all duration-300"
            >
              Email Us
            </a>
          </div>

          <div className="bg-gradient-to-br from-[#B18D0C] to-[#8A6A09] rounded-2xl p-8 text-white">
            <Shield className="w-12 h-12 text-white mb-4" />
            <h3 className="text-2xl font-bold mb-4">Data Protection</h3>
            <p className="text-neutral-100 mb-4">
              Healthcare Medical Center,<br />
              S-55, Whispering Palms Shopping Center,<br />
              Akurli road, Lokhandwala Township,<br />
              Kandivali (E), Mumbai, Maharashtra, 400101
            </p>
            <p className="text-sm text-neutral-200">
              Last Updated: 2025
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
