"use client"

import React, { useState } from "react"
import { ChevronDown, ChevronUp, Shield, Scale, FileText } from "lucide-react"

const sections = [
  {
    id: 1,
    title: "Overview",
    icon: FileText,
    content: `This website is operated by sshaldi.com. Throughout the site, the terms "we", "us" and "our" refer to sshaldi. sshaldi offers this website and the natural turmeric products listed here, conditioned upon your acceptance of all terms, conditions, policies and notices stated below.

By visiting our site and/or purchasing something from us, you engage in our "Service" and agree to be bound by these Terms of Service. Please read these Terms carefully before using our website.`
  },
  {
    id: 2,
    title: "Online Store Terms",
    icon: Shield,
    content: `By using this website, you confirm that you are at least the age of majority in your state or region. You may not use our products for any illegal or unauthorized purpose.

All turmeric or related natural products sold on this website are for general household use. Misuse of the product is strictly your responsibility. A breach of any terms may result in termination of services.`
  },
  {
    id: 3,
    title: "General Conditions",
    icon: Scale,
    content: `We reserve the right to refuse service to anyone for any reason at any time. You understand that your personal information (excluding payment details) may pass through various networks in an unencrypted form. Payment information is always encrypted.

You agree not to reproduce, copy, resell or exploit any portion of our Service or products without written permission from us.`
  },
  {
    id: 4,
    title: "Products & Services",
    icon: FileText,
    content: `The turmeric products listed on sshaldi.com are natural, household-use products. We do not claim any medical, cosmetic, or therapeutic benefits.

Product images and colors displayed on the website are for reference only, and actual product color may vary due to lighting or natural variations in turmeric.

We reserve the right to limit sales to any person or region and to change pricing or product details at any time without notice.`
  },
  {
    id: 5,
    title: "Accuracy of Information",
    icon: Shield,
    content: `We are not responsible if information on this site is not accurate, complete, or current. All content is provided for general informational purposes only.

We may update or modify content at any time without obligation to notify users. It is your responsibility to check for changes periodically.`
  },
  {
    id: 6,
    title: "Disclaimer of Warranties",
    icon: Scale,
    content: `YOUR USE OF THIS WEBSITE AND OUR TURMERIC PRODUCTS IS AT YOUR SOLE RISK. THE WEBSITE AND PRODUCTS ARE PROVIDED ON AN "AS IS" AND "AS AVAILABLE" BASIS.

We make no guarantees regarding outcomes from using natural turmeric products. We disclaim all warranties related to the website or products, including implied warranties of merchantability or fitness for a particular purpose.`
  },
  {
    id: 7,
    title: "Limitation of Liability",
    icon: FileText,
    content: `sshaldi shall not be liable for any damages resulting from the use or misuse of our turmeric products or website content.

Our liability, if any, is limited strictly to the amount you paid for the product, excluding shipping or additional charges. We are not responsible for any indirect, incidental, or consequential damages.`
  },
  {
    id: 8,
    title: "Privacy & Data Protection",
    icon: Shield,
    content: `Your privacy is important to us. Personal information submitted through this website is governed by our Privacy Policy.

We collect device information, order details, and customer support messages solely to provide and improve our service.`
  },
  {
    id: 9,
    title: "Governing Law & Contact",
    icon: Scale,
    content: `These Terms of Service are governed by the laws of India. This website originates from Mumbai, Maharashtra. All disputes are subject to Mumbai jurisdiction.

For any concerns or questions, contact us at care@sshaldi.com

Healthcare Medical Center, S-55, Whispering Palms Shopping Center,
Akurli Road, Lokhandwala Township,
Kandivali (E), Mumbai, Maharashtra 400101`
  }
]

export default function TermsOfService() {
  const [openSection, setOpenSection] = useState(1)

  const toggleSection = (id) => {
    setOpenSection(openSection === id ? null : id)
  }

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
            <Scale className="w-10 h-10 text-[#B18D0C]" />
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 tracking-tight">
            Terms of <span className="text-[#B18D0C]">Service</span>
          </h1>
          <p className="text-neutral-300 text-lg md:text-xl max-w-2xl mx-auto">
            Please read these terms carefully. By using our website or purchasing our natural turmeric products, you agree to the conditions below.
          </p>
          <div className="mt-8 text-sm text-neutral-400">Last Updated: 2025</div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-5xl mx-auto px-6 py-16 md:py-24">

        {/* Important Notice */}
        <div className="bg-gradient-to-r from-[#B18D0C]/10 to-[#B18D0C]/5 border-l-4 border-[#B18D0C] rounded-r-xl p-6 mb-12">
          <div className="flex items-start gap-4">
            <Shield className="w-6 h-6 text-[#B18D0C] mt-1" />
            <div>
              <h3 className="text-lg font-semibold text-neutral-900 mb-2">Important Notice</h3>
              <p className="text-neutral-700">
                These terms apply to your use of sshaldi.com and your purchase of our natural turmeric (haldi) products. We do not provide medical or cosmetic products, and all usage is at your discretion.
              </p>
            </div>
          </div>
        </div>

        {/* Accordion */}
        <div className="space-y-4">
          {sections.map((section) => {
            const Icon = section.icon
            const isOpen = openSection === section.id

            return (
              <div
                key={section.id}
                className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all border border-neutral-100 overflow-hidden"
              >
                <button
                  onClick={() => toggleSection(section.id)}
                  className="w-full px-8 py-6 flex items-center justify-between hover:bg-neutral-50"
                >
                  <div className="flex items-center gap-4">
                    <div className="bg-[#B18D0C]/10 p-3 rounded-xl">
                      <Icon className="w-6 h-6 text-[#B18D0C]" />
                    </div>
                    <h3 className="text-xl font-semibold text-neutral-900">
                      {section.title}
                    </h3>
                  </div>
                  {isOpen ? (
                    <ChevronUp className="w-6 h-6 text-[#B18D0C]" />
                  ) : (
                    <ChevronDown className="w-6 h-6 text-neutral-400" />
                  )}
                </button>

                {isOpen && (
                  <div className="px-8 pb-8 pt-2">
                    <div className="pl-16">
                      <p className="text-neutral-700 leading-relaxed whitespace-pre-line">
                        {section.content}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </div>

        {/* Contact Section */}
        <div className="mt-16 bg-neutral-900 rounded-2xl p-8 md:p-12 text-center">
          <h3 className="text-3xl font-bold text-white mb-4">
            Need Help Understanding Our Terms?
          </h3>
          <p className="text-neutral-300 text-lg mb-8 max-w-2xl mx-auto">
            Our team is here to assist you with any questions related to our Terms or your purchase of our turmeric products.
          </p>
          <a
            href="mailto:care@sshaldi.com"
            className="inline-block bg-[#B18D0C] hover:bg-[#8A6A09] text-white font-semibold py-4 px-8 rounded-xl transition-all shadow-lg"
          >
            Contact Us
          </a>
        </div>
      </div>
    </section>
  )
}
