"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function NotFound() {
  const router = useRouter();
  const [q, setQ] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const query = q.trim();
    if (query.length) {
      router.push(`/shop?search=${encodeURIComponent(query)}`);
    } else {
      router.push("/shop");
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-yellow-50 to-white dark:from-neutral-900 dark:to-neutral-950 flex items-center justify-center p-6">
      {/* Soft decorative background blobs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div
          className="absolute -left-20 -top-36 w-[520px] h-[520px] rounded-full blur-3xl opacity-20"
          style={{
            background:
              "radial-gradient(circle at 30% 30%, #F4D47C, transparent 40%)",
          }}
        />
        <div
          className="absolute -right-36 -bottom-28 w-[420px] h-[420px] rounded-full blur-2xl opacity-20 animate-[float_8s_ease-in-out_infinite]"
          style={{
            background:
              "radial-gradient(circle at 70% 70%, #D9A40C66, transparent 40%)",
          }}
        />
      </div>

      <div className="relative w-full max-w-5xl">
        <div className="bg-white dark:bg-neutral-900 shadow-2xl dark:shadow-black/50 rounded-3xl overflow-hidden border border-neutral-100 dark:border-neutral-800">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            {/* Left: content */}
            <section className="p-8 sm:p-10 lg:p-14 flex flex-col justify-center gap-6">
              {/* Logo */}
              <div className="flex items-center gap-3">
                <img
                  src="/companylogo.jpg"
                  alt="Shuddha Soneri Haldi"
                  className="h-12 w-auto object-contain rounded-md shadow-sm"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).style.display = "none";
                  }}
                />
                <div>
                  <p className="text-xs uppercase tracking-wider text-neutral-500">
                    Shuddha Soneri Haldi
                  </p>
                  <p className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
                    Pure • Organic • Handcrafted
                  </p>
                </div>
              </div>

              <h1 className="text-7xl sm:text-8xl font-extrabold tracking-tight text-neutral-900 dark:text-neutral-50 leading-none">
                404
              </h1>

              <p className="max-w-xl text-neutral-600 dark:text-neutral-300 text-lg">
                Oops! The haldi trail ends here. The page you’re looking for
                might have been moved, renamed, or may never have existed. But
                don’t worry — let’s get you back to purity and wellness.
              </p>

              {/* Search */}
              <form
                onSubmit={handleSubmit}
                className="mt-2 flex w-full max-w-2xl gap-3 items-center"
                role="search"
                aria-label="Search products"
              >
                <label htmlFor="site-search" className="sr-only">
                  Search products
                </label>
                <input
                  id="site-search"
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Search for haldi powder, ubtan, face packs..."
                  className="flex-1 min-w-0 border border-neutral-200 dark:border-neutral-800 rounded-xl px-4 py-3 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-neutral-50 placeholder:text-neutral-400 focus:ring-2 focus:ring-[#D9A40C66] outline-none transition"
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-xl px-5 py-3 bg-gradient-to-r from-[#D9A40C] to-[#B8860B] text-white font-semibold shadow hover:brightness-105 focus-visible:ring-4 focus-visible:ring-[#D9A40C40]"
                >
                  Search
                </button>
              </form>

              <div className="mt-4 flex flex-wrap gap-3 items-center">
                <Link
                  href="/"
                  className="inline-block px-4 py-2 rounded-lg border border-neutral-200 dark:border-neutral-800 text-neutral-800 dark:text-neutral-200 hover:bg-neutral-50 dark:hover:bg-neutral-800"
                >
                  Home
                </Link>

                <Link
                  href="/shop"
                  className="inline-block px-4 py-2 rounded-lg bg-[#D9A40C] text-white font-medium hover:opacity-95"
                >
                  Browse Shop
                </Link>

                <Link
                  href="/contact-us"
                  className="inline-block px-4 py-2 rounded-lg border border-neutral-200 dark:border-neutral-800 text-neutral-800 dark:text-neutral-200 hover:bg-neutral-50 dark:hover:bg-neutral-800"
                >
                  Contact Us
                </Link>

                <a
                  href="mailto:info@shuddhasonerihaldi.com?subject=Broken%20link%20on%20site%20404"
                  className="inline-block px-4 py-2 rounded-lg text-sm text-neutral-600 hover:underline"
                >
                  Report this page
                </a>
              </div>

              {/* Additional UX */}
              <p className="mt-6 text-sm text-neutral-500 dark:text-neutral-400">
                Pro tip: If a link brought you here, try searching the product
                name or visit our{" "}
                <Link href="/shop" className="underline">
                  shop
                </Link>
                .
              </p>
            </section>

            {/* Right: turmeric visual */}
            <aside className="relative bg-yellow-50 dark:bg-neutral-950 p-6 sm:p-8 lg:p-12 flex items-center justify-center">
              <div className="w-full max-w-md">
                <div className="rounded-2xl overflow-hidden shadow-inner border border-neutral-100 dark:border-neutral-800">
                  <div className="relative bg-gradient-to-br from-white/70 to-[#FAF3D0]/50 dark:from-neutral-900 dark:to-neutral-800 p-6">
                    <div className="absolute -top-8 left-6 w-24 h-24 rounded-2xl bg-white dark:bg-neutral-900 shadow-md flex items-center justify-center transform rotate-6">
                      <img
                        src="/companylogo.jpg"
                        alt="Shuddha Soneri Haldi logo"
                        className="h-14 w-auto object-contain"
                        onError={(e) => {
                          (e.currentTarget as HTMLImageElement).style.display = "none";
                        }}
                      />
                    </div>

                    <div className="pt-10">
                      <h3 className="text-xl font-semibold text-neutral-900 dark:text-neutral-50">
                        Discover our Pure Haldi Essentials
                      </h3>
                      <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-300">
                        100% organic, stone-ground, and traditionally sourced
                        haldi products for daily wellness.
                      </p>

                      <div className="mt-4 grid grid-cols-2 gap-3">
                        <div className="rounded-lg p-3 bg-white dark:bg-neutral-900 border border-neutral-100 dark:border-neutral-800">
                          <div className="h-20 w-full bg-yellow-100 dark:bg-neutral-800 rounded-md flex items-center justify-center text-xs text-neutral-600">
                            Product image
                          </div>
                          <p className="mt-2 text-sm font-medium text-neutral-800 dark:text-neutral-200">
                            Soneri Haldi Powder
                          </p>
                          <p className="text-xs text-neutral-500">₹299</p>
                        </div>

                        <div className="rounded-lg p-3 bg-white dark:bg-neutral-900 border border-neutral-100 dark:border-neutral-800">
                          <div className="h-20 w-full bg-yellow-100 dark:bg-neutral-800 rounded-md flex items-center justify-center text-xs text-neutral-600">
                            Product image
                          </div>
                          <p className="mt-2 text-sm font-medium text-neutral-800 dark:text-neutral-200">
                            White Haldi Powder
                          </p>
                          <p className="text-xs text-neutral-500">₹499</p>
                        </div>
                      </div>

                      <div className="mt-5">
                        <Link
                          href="/shop"
                          className="inline-block px-4 py-2 rounded-lg bg-transparent border border-[#D9A40C] text-[#D9A40C] hover:bg-[#D9A40C] hover:text-white transition"
                        >
                          Explore products
                        </Link>
                      </div>
                    </div>
                  </div>

                  <div className="px-6 py-3 bg-neutral-100 dark:bg-neutral-900 text-xs text-neutral-600 dark:text-neutral-400">
                    100% Pure • Hand-processed • Traditional Indian Wellness
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </div>

      {/* Float animation */}
      <style jsx>{`
        @keyframes float {
          0% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(18px);
          }
          100% {
            transform: translateY(0px);
          }
        }
        .animate-[float_8s_ease-in-out_infinite] {
          animation: float 8s ease-in-out infinite;
        }
      `}</style>
    </main>
  );
}
