"use client"

import * as React from "react"
import { motion } from "motion/react"
import { Sparkles, Quote } from "lucide-react"
import { TestimonialsColumn, Testimonial } from "@/components/ui/testimonials-column"

// Utility function
const cn = (...classes: (string | undefined | false)[]) => {
  return classes.filter(Boolean).join(' ')
}


// Default testimonials by company
const testimonialsByCompany: Record<string, Testimonial[]> = {
  sshaldi: [
    {
      name: 'Ritika Shah',
      profession: 'Mumbai',
      rating: 5,
      quote: 'The aroma of Shuddha Soneri Haldi is incredibly potent. You can tell it\'s high curcumin just by the deep orange color. My curries have never tasted better!',
    },
    {
      name: 'Rahul Sinha',
      profession: 'Delhi',
      rating: 5,
      quote: 'I started drinking Golden Milk with this turmeric every night, and my joint pain has significantly reduced. It\'s truly pure and effective.',
    },
    {
      name: 'Karan Patel',
      profession: 'Ahmedabad',
      rating: 4.5,
      quote: 'Unlike store-bought turmeric, this doesn\'t have that artificial yellow look. It feels authentic and organic. Highly recommended for health-conscious families.',
    },
    {
      name: 'Priya Malhotra',
      profession: 'Bangalore',
      rating: 5,
      quote: 'I use it for my face packs and also in cooking. It gives a natural glow without staining too much, and the taste is earthy and rich.',
    },
    {
      name: 'Vikram Singh',
      profession: 'Jaipur',
      rating: 5,
      quote: 'Best organic turmeric I\'ve found in India. The packaging keeps it fresh, and the quality is consistent. A staple in my kitchen now.',
    },
    {
      name: 'Ananya Gupta',
      profession: 'Pune',
      rating: 4.5,
      quote: 'My immunity has improved since I switched to Shuddha Soneri Haldi. It\'s worth every penny for the purity you get.',
    }
  ],
  default: [
    {
      name: 'Neha Kapoor',
      profession: 'Chandigarh',
      rating: 5,
      quote: 'I love that it\'s sourced directly from farmers. You can taste the difference in quality compared to big commercial brands.',
    },
    {
      name: 'Rohit Deshmukh',
      profession: 'Nagpur',
      rating: 5,
      quote: 'The texture is so fine and the color is vibrant. It makes my dishes look and taste amazing. Will definitely buy again.',
    },
    {
      name: 'Simran Kaur',
      profession: 'Ludhiana',
      rating: 4.5,
      quote: 'Finally found turmeric that is free from adulteration. I feel safe using this for my children\'s milk.',
    },
    {
      name: 'Meera Iyer',
      profession: 'Kochi',
      rating: 5,
      quote: 'Excellent product! The high curcumin content is evident. It\'s potent, so you need to use less quantity than usual.',
    },
    {
      name: 'Rajesh Khanna',
      profession: 'Indore',
      rating: 5,
      quote: 'Great packaging and fast delivery. The turmeric smells fresh and authentic, just like how it used to be in the old days.',
    },
    {
      name: 'Pooja Sharma',
      profession: 'Noida',
      rating: 4.5,
      quote: 'I\'ve recommended this to all my friends. It\'s a game-changer for anyone who cares about what they eat.',
    }
  ],
}

interface TestimonialsProps {
  companySlug?: string
  items?: Testimonial[]
  variant?: "light" | "dark"
  useScrollAnimation?: boolean
}

export default function Testimonials({ companySlug, items }: TestimonialsProps) {
  const testimonials = React.useMemo(() => {
    if (items && items.length > 0) return items
    if (companySlug && testimonialsByCompany[companySlug]) {
      return testimonialsByCompany[companySlug]
    }
    return testimonialsByCompany.default
  }, [companySlug, items])

  // Split testimonials into 3 columns for desktop, 2 for tablet, 1 for mobile
  const firstColumn = testimonials.slice(0, 3)
  const secondColumn = testimonials.slice(3, 6)
  const thirdColumn = testimonials.slice(6, 9)

  // If we don't have enough testimonials to fill columns, reuse them to create density
  const filledFirstColumn = firstColumn.length > 0 ? firstColumn : testimonials.slice(0, 2)
  const filledSecondColumn = secondColumn.length > 0 ? secondColumn : testimonials.slice(2, 4)
  const filledThirdColumn = thirdColumn.length > 0 ? thirdColumn : testimonials.slice(4, 6)

  return (
    <section className="py-24 px-4 relative overflow-hidden bg-stone-50">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-amber-200 to-transparent opacity-50" />
        <div className="absolute top-20 left-10 w-[600px] h-[600px] bg-amber-100/30 rounded-full blur-3xl mix-blend-multiply" />
        <div className="absolute bottom-20 right-10 w-[500px] h-[500px] bg-yellow-100/30 rounded-full blur-3xl mix-blend-multiply" />
      </div>

      <div className="container mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true }}
          className="flex flex-col items-center justify-center max-w-[640px] mx-auto mb-20 text-center"
        >
          <motion.div
            className="inline-flex items-center gap-2 mb-6 px-4 py-2 bg-white rounded-full border border-amber-100 shadow-sm"
            whileHover={{ scale: 1.05 }}
          >
            <Quote className="w-4 h-4 text-amber-600 fill-amber-600" />
            <span className="text-sm font-bold text-amber-800 uppercase tracking-wide">Wall of Love</span>
          </motion.div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6 text-gray-900">
            What our users say
          </h2>
          <p className="text-lg text-gray-500 leading-relaxed max-w-2xl font-light">
            Join thousands of satisfied customers who have embraced a healthier lifestyle with our premium, high-curcumin turmeric.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 [mask-image:linear-gradient(to_bottom,transparent,black_10%,black_90%,transparent)] max-h-[800px] overflow-hidden">
          <TestimonialsColumn testimonials={filledFirstColumn} duration={15} />
          <TestimonialsColumn testimonials={filledSecondColumn} className="hidden md:block" duration={19} />
          <TestimonialsColumn testimonials={filledThirdColumn} className="hidden lg:block" duration={17} />
        </div>
      </div>
    </section>
  )
}