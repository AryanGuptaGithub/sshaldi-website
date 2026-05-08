"use client"

import React from "react"
import { motion } from "motion/react"
import Image from "next/image"
import { Star, Quote } from "lucide-react"

export interface Testimonial {
    quote: string
    name: string
    profession?: string
    rating?: number
    image?: string
}

export const TestimonialsColumn = (props: {
    className?: string
    testimonials: Testimonial[]
    duration?: number
}) => {
    return (
        <div className={props.className}>
            <motion.div
                animate={{
                    translateY: "-50%",
                }}
                transition={{
                    duration: props.duration || 10,
                    repeat: Infinity,
                    ease: "linear",
                    repeatType: "loop",
                }}
                className="flex flex-col gap-6 pb-6"
            >
                {[...new Array(2)].map((_, index) => (
                    <React.Fragment key={index}>
                        {props.testimonials.map(({ quote, name, profession, rating, image }, i) => (
                            <div
                                key={i}
                                className="p-6 rounded-3xl border-2 border-amber-100 bg-white/80 backdrop-blur-sm shadow-lg hover:shadow-xl hover:shadow-amber-500/10 hover:border-amber-300 transition-all duration-300 group"
                            >
                                <div className="mb-4 relative">
                                    <Quote className="w-8 h-8 text-amber-200 absolute -top-2 -left-2 opacity-50" />
                                    <p className="text-gray-700 leading-relaxed relative z-10 pl-4">{quote}</p>
                                </div>

                                <div className="flex items-center gap-3 mt-5">
                                    <div className="relative">
                                        <div className="absolute inset-0 bg-amber-200 rounded-full blur-sm opacity-50 group-hover:opacity-100 transition-opacity" />
                                        {image ? (
                                            <Image
                                                width={48}
                                                height={48}
                                                src={image}
                                                alt={name}
                                                className="h-12 w-12 rounded-full object-cover border-2 border-white relative z-10"
                                            />
                                        ) : (
                                            <div className="h-12 w-12 rounded-full bg-gradient-to-br from-amber-400 to-yellow-500 flex items-center justify-center text-white font-bold text-lg border-2 border-white relative z-10 shadow-sm">
                                                {name.charAt(0)}
                                            </div>
                                        )}
                                    </div>

                                    <div className="flex flex-col">
                                        <div className="font-bold text-gray-900 tracking-tight leading-5 group-hover:text-amber-700 transition-colors">
                                            {name}
                                        </div>
                                        {profession && (
                                            <div className="text-sm text-gray-500 leading-5 mt-0.5">{profession}</div>
                                        )}
                                        <div className="flex items-center gap-0.5 mt-1">
                                            {[...Array(5)].map((_, starIndex) => (
                                                <Star
                                                    key={starIndex}
                                                    className={`w-3 h-3 ${starIndex < (rating || 5)
                                                            ? "text-amber-400 fill-amber-400"
                                                            : "text-gray-200 fill-gray-200"
                                                        }`}
                                                />
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </React.Fragment>
                ))}
            </motion.div>
        </div>
    )
}
