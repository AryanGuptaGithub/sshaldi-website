import React, { useState } from "react"
import { Plus, Minus, Sparkles } from "lucide-react"
import { motion, AnimatePresence } from "motion/react"

interface FAQItem {
  question: string
  answer: string
}

interface FAQProps {
  companySlug?: string
  items?: FAQItem[]
}

// FAQ data organized by company - Updated for Turmeric brand
const faqByCompany: Record<string, FAQItem[]> = {
  sshaldi: [
    {
      question: "What makes Shuddha Soneri Haldi different from regular turmeric?",
      answer:
        "Shuddha Soneri Haldi is organically grown in our own farms, ensuring 100% purity without any additives or chemicals. Our turmeric is carefully harvested and processed to retain maximum curcumin content and natural oils, making it far more potent than regular store-bought turmeric.",
    },
    {
      question: "How should I store Shuddha Soneri Haldi to maintain its freshness?",
      answer:
        "Store in an airtight container in a cool, dry place away from direct sunlight. Proper storage helps preserve the natural aroma, color, and health benefits of our premium turmeric for up to 12 months.",
    },
    {
      question: "Can I use Shuddha Soneri Haldi for both cooking and wellness purposes?",
      answer:
        "Absolutely! Our turmeric is versatile and can be used in cooking, making golden milk, face masks, or as a natural supplement. It's 100% pure and safe for all applications.",
    },
    {
      question: "Is Shuddha Soneri Haldi certified organic and non-GMO?",
      answer:
        "Yes, our turmeric is certified organic and completely non-GMO. We follow sustainable farming practices and never use pesticides or chemical fertilizers, ensuring you get the purest form of nature's golden spice.",
    },
    {
      question: "What are the main health benefits of consuming Shuddha Soneri Haldi regularly?",
      answer:
        "Regular consumption helps boost immunity, reduce inflammation, improve digestion, enhance skin health, and support joint function. The high curcumin content acts as a powerful antioxidant and anti-inflammatory agent.",
    },
  ],

  // Default FAQs (for other companies or fallback)
  default: [
    {
      question: "What is your return policy?",
      answer:
        "We offer a 30-day return policy for unopened and unused products. Please contact our customer service for detailed return instructions.",
    },
    {
      question: "How do I track my order?",
      answer:
        "Once your order ships, you'll receive a tracking number via email or SMS. You can use this to track your shipment in real-time.",
    },
    {
      question: "Are the products organic and natural?",
      answer:
        "Yes, all our turmeric products are 100% organic, naturally grown, and free from harmful chemicals or additives.",
    },
    {
      question: "How long does shipping take?",
      answer:
        "Standard shipping takes 3-5 business days across India. Express delivery options are available during checkout for faster delivery.",
    },
  ],
}


export default function FAQ({ companySlug, items }: FAQProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  // Determine which FAQs to show
  const getFAQs = (): FAQItem[] => {
    // If custom items provided, use them
    if (items && items.length > 0) {
      return items
    }

    // If company slug provided, look up company-specific FAQs
    if (companySlug) {
      const companyFAQs = faqByCompany[companySlug.toLowerCase()]
      if (companyFAQs) {
        return companyFAQs
      }
    }

    // Fall back to default FAQs
    return faqByCompany.default
  }

  const faqs = getFAQs()

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  if (faqs.length === 0) {
    return null
  }

  return (
    <section className="bg-gradient-to-br from-amber-50/50 to-yellow-50/30 max-w-4xl mx-auto p-8 sm:p-12 rounded-3xl border border-amber-100 shadow-xl shadow-amber-900/5">
      {/* Header */}
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-amber-200 text-amber-700 text-sm font-semibold mb-4 shadow-sm">
          <Sparkles className="w-4 h-4" />
          <span>Got Questions?</span>
        </div>
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
          Frequently Asked <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-600 to-yellow-600">Questions</span>
        </h2>
        <p className="text-gray-500 font-light">Everything you need to know about our premium turmeric products</p>
      </div>

      {/* FAQ Items */}
      <div className="space-y-4">
        {faqs.map((faq, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className="bg-white rounded-2xl border border-amber-100 overflow-hidden hover:shadow-lg hover:border-amber-200 transition-all duration-300"
          >
            <button
              onClick={() => toggleFAQ(index)}
              className="cursor-pointer w-full flex justify-between items-center text-left p-6 focus:outline-none group"
            >
              <span className="text-base md:text-lg font-semibold text-gray-900 pr-4 group-hover:text-amber-700 transition-colors">
                {faq.question}
              </span>
              <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${openIndex === index
                  ? 'bg-amber-500 text-white rotate-180'
                  : 'bg-amber-50 text-amber-600 group-hover:bg-amber-100'
                }`}>
                {openIndex === index ? (
                  <Minus className="w-4 h-4" />
                ) : (
                  <Plus className="w-4 h-4" />
                )}
              </div>
            </button>

            <AnimatePresence>
              {openIndex === index && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="px-6 pb-6 text-gray-600 leading-relaxed border-t border-amber-50 pt-4">
                    {faq.answer}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>

      {/* Footer note */}
      <div className="mt-8 text-center">
        <p className="text-sm text-gray-500">
          Still have questions?{" "}
          <a href="tel:+919819079079" className="text-amber-600 font-semibold hover:text-amber-700 hover:underline">
            Contact our support team
          </a>
        </p>
      </div>
    </section>
  )
}