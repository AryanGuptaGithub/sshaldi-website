"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";
import { Mail, Phone, MapPin, ArrowRight, Sparkles } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative bg-gradient-to-b from-neutral-900 via-black to-neutral-950 text-neutral-100 overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-amber-500 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-yellow-500 rounded-full blur-[120px]" />
      </div>

      {/* Decorative top border with animated gradient */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-amber-500 to-transparent">
        <div className="h-full w-full bg-gradient-to-r from-amber-400 via-yellow-500 to-amber-400 animate-pulse" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">

            {/* Brand Section - Enhanced */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-5 space-y-8"
            >
              <Link href="/" className="inline-block group" prefetch={true}>
                <div className="flex items-center gap-4 transition-all duration-300 group-hover:scale-105">
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-amber-500 to-yellow-500 rounded-2xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity" />
                    <Image
                      src="/companylogo.jpg"
                      alt="Shuddha Soneri Haldi Logo"
                      width={90}
                      height={90}
                      className="relative object-contain rounded-2xl shadow-2xl ring-2 ring-amber-500/30"
                      priority
                    />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-3xl font-bold tracking-tight bg-gradient-to-r from-amber-400 via-yellow-500 to-amber-400 bg-clip-text text-transparent">
                      Shuddha Soneri Haldi
                    </span>
                    <span className="text-xs text-amber-500/80 tracking-widest uppercase font-semibold mt-1">
                      Nature's Golden Spice
                    </span>
                  </div>
                </div>
              </Link>

              <p className="text-base text-neutral-300 leading-relaxed max-w-md">
                Bringing you the purest, organically grown turmeric from our own farms.
                Crafted with ancient wisdom and modern standards for your health and wellness.
              </p>

              {/* Trust Badges */}
              <div className="flex flex-wrap gap-3">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-amber-500/10 to-yellow-500/10 border border-amber-500/20">
                  <Sparkles className="w-4 h-4 text-amber-400" />
                  <span className="text-xs font-semibold text-amber-300">100% Organic</span>
                </div>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-green-500/10 to-emerald-500/10 border border-green-500/20">
                  <svg className="w-4 h-4 text-green-400" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                  </svg>
                  <span className="text-xs font-semibold text-green-300">Certified Pure</span>
                </div>
              </div>

              {/* Social Media Icons - Enhanced */}
              <div className="flex gap-4">
                <a
                  href="https://www.facebook.com/profile.php?id=61577724667445"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="group relative w-12 h-12 rounded-xl bg-gradient-to-br from-neutral-800 to-neutral-900 flex items-center justify-center hover:from-amber-500 hover:to-yellow-600 transition-all duration-300 shadow-lg hover:shadow-amber-500/50 hover:scale-110"
                >
                  <svg
                    className="w-5 h-5 text-neutral-400 group-hover:text-white transition-colors relative z-10"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M22.675 0h-21.35C.597 0 0 .597 0 1.326v21.348C0 23.403.597 24 1.326 24H12.82v-9.294H9.692V11.07h3.128V8.414c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.794.143v3.24l-1.918.001c-1.504 0-1.796.715-1.796 1.764v2.315h3.587l-.467 3.636h-3.12V24h6.116C23.403 24 24 23.403 24 22.674V1.326C24 .597 23.403 0 22.675 0z" />
                  </svg>
                </a>

                <a
                  href="https://www.instagram.com/ss.haldi/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="group relative w-12 h-12 rounded-xl bg-gradient-to-br from-neutral-800 to-neutral-900 flex items-center justify-center hover:from-amber-500 hover:to-yellow-600 transition-all duration-300 shadow-lg hover:shadow-amber-500/50 hover:scale-110"
                >
                  <svg
                    className="w-5 h-5 text-neutral-400 group-hover:text-white transition-colors relative z-10"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2Zm0 1.5A4.25 4.25 0 0 0 3.5 7.75v8.5A4.25 4.25 0 0 0 7.75 20.5h8.5a4.25 4.25 0 0 0 4.25-4.25v-8.5A4.25 4.25 0 0 0 16.25 3.5h-8.5Zm8 2.25a.75.75 0 1 1 0 1.5.75.75 0 0 1 0-1.5Zm-4 1.25a5.5 5.5 0 1 1 0 11 5.5 5.5 0 0 1 0-11Zm0 1.5a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z" />
                  </svg>
                </a>

                <a
                  href="https://www.youtube.com/@sshaldisofficial4274"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                  className="group relative w-12 h-12 rounded-xl bg-gradient-to-br from-neutral-800 to-neutral-900 flex items-center justify-center hover:from-amber-500 hover:to-yellow-600 transition-all duration-300 shadow-lg hover:shadow-amber-500/50 hover:scale-110"
                >
                  <svg
                    className="w-5 h-5 text-neutral-400 group-hover:text-white transition-colors relative z-10"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M23.498 6.186a2.965 2.965 0 0 0-2.087-2.1C19.548 3.5 12 3.5 12 3.5s-7.548 0-9.411.586a2.965 2.965 0 0 0-2.087 2.1A31.42 31.42 0 0 0 0 12a31.42 31.42 0 0 0 .502 5.814 2.965 2.965 0 0 0 2.087 2.1C4.452 20.5 12 20.5 12 20.5s7.548 0 9.411-.586a2.965 2.965 0 0 0 2.087-2.1A31.42 31.42 0 0 0 24 12a31.42 31.42 0 0 0-.502-5.814ZM9.545 15.568V8.432L15.818 12l-6.273 3.568Z" />
                  </svg>
                </a>
              </div>
            </motion.div>

            {/* Navigation Columns - Enhanced */}
            <div className="lg:col-span-7">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-10">

                {/* Categories */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                >
                  <h4 className="text-sm font-bold text-amber-400 mb-5 tracking-wider uppercase flex items-center gap-2">
                    <span className="w-1 h-4 bg-gradient-to-b from-amber-400 to-yellow-500 rounded-full" />
                    Products
                  </h4>
                  <ul className="space-y-3">
                    <li>
                      <Link href="/shop/" className="group text-sm text-neutral-400 hover:text-amber-400 transition-all duration-200 flex items-center gap-2">
                        <ArrowRight className="w-3 h-3 opacity-0 -ml-5 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300" />
                        <span>The Golden Turmeric</span>
                      </Link>
                    </li>
                    <li>
                      <Link href="/shop/" className="group text-sm text-neutral-400 hover:text-amber-400 transition-all duration-200 flex items-center gap-2">
                        <ArrowRight className="w-3 h-3 opacity-0 -ml-5 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300" />
                        <span>Shuddha Soneri Haldi</span>
                      </Link>
                    </li>
                  </ul>
                </motion.div>

                {/* Company */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                >
                  <h4 className="text-sm font-bold text-amber-400 mb-5 tracking-wider uppercase flex items-center gap-2">
                    <span className="w-1 h-4 bg-gradient-to-b from-amber-400 to-yellow-500 rounded-full" />
                    Company
                  </h4>
                  <ul className="space-y-3">
                    <li><Link href="/about-us" className="group text-sm text-neutral-400 hover:text-amber-400 transition-all duration-200 flex items-center gap-2">
                      <ArrowRight className="w-3 h-3 opacity-0 -ml-5 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300" />
                      <span>About Us</span>
                    </Link></li>
                    <li><Link href="/blog" className="group text-sm text-neutral-400 hover:text-amber-400 transition-all duration-200 flex items-center gap-2">
                      <ArrowRight className="w-3 h-3 opacity-0 -ml-5 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300" />
                      <span>Blog</span>
                    </Link></li>
                    <li><Link href="/contact-us" className="group text-sm text-neutral-400 hover:text-amber-400 transition-all duration-200 flex items-center gap-2">
                      <ArrowRight className="w-3 h-3 opacity-0 -ml-5 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300" />
                      <span>Contact Us</span>
                    </Link></li>
                  </ul>
                </motion.div>

                {/* Policies */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                >
                  <h4 className="text-sm font-bold text-amber-400 mb-5 tracking-wider uppercase flex items-center gap-2">
                    <span className="w-1 h-4 bg-gradient-to-b from-amber-400 to-yellow-500 rounded-full" />
                    Policies
                  </h4>
                  <ul className="space-y-3">
                    <li><Link href="/termsofservice" className="group text-sm text-neutral-400 hover:text-amber-400 transition-all duration-200 flex items-center gap-2">
                      <ArrowRight className="w-3 h-3 opacity-0 -ml-5 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300" />
                      <span>Terms of Service</span>
                    </Link></li>
                    <li><Link href="/refund-policy" className="group text-sm text-neutral-400 hover:text-amber-400 transition-all duration-200 flex items-center gap-2">
                      <ArrowRight className="w-3 h-3 opacity-0 -ml-5 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300" />
                      <span>Refund Policy</span>
                    </Link></li>
                    <li><Link href="/privacy-policy" className="group text-sm text-neutral-400 hover:text-amber-400 transition-all duration-200 flex items-center gap-2">
                      <ArrowRight className="w-3 h-3 opacity-0 -ml-5 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300" />
                      <span>Privacy Policy</span>
                    </Link></li>
                    <li><Link href="/orders-and-returns" className="group text-sm text-neutral-400 hover:text-amber-400 transition-all duration-200 flex items-center gap-2">
                      <ArrowRight className="w-3 h-3 opacity-0 -ml-5 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300" />
                      <span>Orders & Returns</span>
                    </Link></li>
                  </ul>
                </motion.div>

                {/* Contact */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                >
                  <h4 className="text-sm font-bold text-amber-400 mb-5 tracking-wider uppercase flex items-center gap-2">
                    <span className="w-1 h-4 bg-gradient-to-b from-amber-400 to-yellow-500 rounded-full" />
                    Contact
                  </h4>
                  <div className="space-y-4">
                    <a href="mailto:sshaldi.in@gmail.com" className="group flex items-start gap-3 text-sm text-neutral-400 hover:text-amber-400 transition-colors">
                      <Mail className="w-4 h-4 mt-0.5 flex-shrink-0 group-hover:scale-110 transition-transform" />
                      <span>sshaldi.in@gmail.com</span>
                    </a>
                    <div className="flex items-start gap-3">
                      <Phone className="w-4 h-4 mt-0.5 flex-shrink-0 text-amber-400" />
                      <div className="text-sm text-neutral-400 space-y-1">
                        <a href="tel:+919967417486" className="block hover:text-amber-400 transition-colors">
                          +91 9967417486
                        </a>
                        <a href="tel:+919819079079" className="block hover:text-amber-400 transition-colors">
                          +91 9967417486
                        </a>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0 text-amber-400" />
                      <address className="not-italic text-sm text-neutral-400 leading-relaxed">
                        Healthcare Medical Center, S-55,<br />
                        Whispering Palms Shopping Center,<br />
                        Akurli Road, Lokhandwala Township,<br />
                        Kandivali (E), Mumbai - 400101
                      </address>
                    </div>
                  </div>
                </motion.div>

              </div>
            </div>

          </div>
        </div>

        {/* Divider with gradient */}
        <div className="h-px bg-gradient-to-r from-transparent via-amber-500/30 to-transparent" />

        {/* Bottom Bar - Enhanced */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="py-8"
        >
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-sm text-neutral-500">
              © {new Date().getFullYear()} <span className="text-amber-400 font-semibold">Shuddha Soneri Haldi</span>. All rights reserved.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-neutral-500">
              <span className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-neutral-800/50 border border-neutral-700/50">
                <svg className="w-4 h-4 text-amber-400" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                </svg>
                <span className="text-neutral-300">International Standards</span>
              </span>

              <span className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-neutral-800/50 border border-neutral-700/50">
                <svg className="w-4 h-4 text-amber-400" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                </svg>
                <span className="text-neutral-300">Made in India</span>
              </span>
            </div>
          </div>
        </motion.div>

      </div>
    </footer>
  );
}
