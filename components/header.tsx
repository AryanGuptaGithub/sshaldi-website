"use client"

import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { CartIcon } from "@/components/cart-icon"
import { useSession, signOut } from "next-auth/react"
import { useRouter, usePathname } from "next/navigation"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { User, LogOut, ShoppingBag, ChevronDown, Store } from "lucide-react"
import { cn } from "@/lib/utils"

export function Header() {
  const { data: session } = useSession()
  const router = useRouter()
  const pathname = usePathname()

  const navLinks = [
    { href: "/about-us", label: "About Us" },
    { href: "/gallary", label: "Gallery" },
    { href: "/did-you-know", label: "Did you know" },
    { href: "/recipes", label: "Recipes" },
    { href: "/blog", label: "Blogs" },
    { href: "/contact-us", label: "Contact" },
  ]

  return (
    <header className="sticky top-0 z-50 w-full border-b border-amber-500/10 bg-background/80 backdrop-blur-md supports-[backdrop-filter]:bg-background/60 shadow-sm shadow-amber-500/5 transition-all duration-300">
      <div className="container mx-auto px-4">
        {/* Main header row */}
        <div className="flex h-16 items-center justify-between gap-4">

          {/* LEFT: Logo */}
          <div className="flex-none">
            <button
              onClick={() => {
                router.push("/");
              }}
              className="flex items-center focus:outline-none shrink-0 cursor-pointer transition-transform hover:scale-105 active:scale-95"
              aria-label="Go to home"
            >
              <Image
                src="/companylogo.jpg"
                alt="Logo"
                width={120}
                height={120}
                className="object-contain w-auto h-10 sm:h-12 lg:h-14"
                priority
              />
            </button>
          </div>

          {/* CENTER: Navigation Links (Desktop) */}
          <nav className="hidden lg:flex items-center gap-8 absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            {navLinks.map((link) => {
              const isActive = pathname === link.href
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "text-sm font-medium transition-colors relative group",
                    isActive ? "text-amber-600" : "text-muted-foreground hover:text-amber-600"
                  )}
                  prefetch={true}
                >
                  {link.label}
                  <span className={cn(
                    "absolute -bottom-1 left-0 h-0.5 bg-amber-500 transition-all duration-300",
                    isActive ? "w-full" : "w-0 group-hover:w-full"
                  )} />
                </Link>
              )
            })}
          </nav>

          {/* RIGHT: Shop + Cart + User + Mobile Menu */}
          <div className="flex items-center gap-2 sm:gap-4 justify-end flex-none">

            {/* Shop Link */}
            <Link
              href="/shop"
              className={cn(
                "flex items-center gap-2 text-sm font-medium transition-colors group",
                pathname === "/shop" ? "text-amber-600" : "text-muted-foreground hover:text-amber-600"
              )}
              prefetch={true}
            >
              <Store className={cn(
                "w-5 h-5 lg:w-4 lg:h-4 transition-colors",
                pathname === "/shop" ? "text-amber-500" : "group-hover:text-amber-500"
              )} />
              <span className="hidden sm:inline">Shop</span>
            </Link>

            <CartIcon />

            {session?.user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm" className="gap-2 rounded-full hover:bg-amber-500/10 hover:text-amber-700 transition-colors" aria-label="Account menu">
                    <User className="w-4 h-4" />
                    <span className="hidden xl:inline max-w-[120px] truncate font-medium">
                      {session.user.name || session.user.email}
                    </span>
                    <ChevronDown className="w-3 h-3 text-muted-foreground" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56 p-2 bg-background/95 backdrop-blur-md border-amber-500/20 shadow-xl shadow-amber-500/10 rounded-xl">
                  {/* Mobile navigation in dropdown */}
                  <div className="lg:hidden border-b border-border/50 mb-2 pb-2 space-y-1">
                    {navLinks.map((link) => (
                      <DropdownMenuItem key={link.href} asChild className={cn(
                        "rounded-lg focus:bg-amber-500/10 focus:text-amber-700 cursor-pointer",
                        pathname === link.href && "bg-amber-50 text-amber-700"
                      )}>
                        <Link href={link.href} className="flex font-medium items-center gap-2 w-full" prefetch={false}>
                          {link.label}
                        </Link>
                      </DropdownMenuItem>
                    ))}
                  </div>

                  <div className="space-y-1">
                    <DropdownMenuItem asChild className={cn(
                      "rounded-lg focus:bg-amber-500/10 focus:text-amber-700 cursor-pointer",
                      pathname === "/profile" && "bg-amber-50 text-amber-700"
                    )}>
                      <Link href="/profile" className="flex font-medium items-center gap-2 w-full" prefetch={false}>
                        <User className="w-4 h-4 text-amber-500" />
                        My Profile
                      </Link>
                    </DropdownMenuItem>

                    <DropdownMenuItem asChild className={cn(
                      "rounded-lg focus:bg-amber-500/10 focus:text-amber-700 cursor-pointer",
                      pathname === "/profile/orders" && "bg-amber-50 text-amber-700"
                    )}>
                      <Link href="/profile/orders" className="flex font-medium items-center gap-2 w-full" prefetch={false}>
                        <ShoppingBag className="w-4 h-4 text-amber-500" />
                        My Orders
                      </Link>
                    </DropdownMenuItem>

                    {session.user.role === "admin" && (
                      <DropdownMenuItem asChild className={cn(
                        "rounded-lg focus:bg-amber-500/10 focus:text-amber-700 cursor-pointer",
                        pathname === "/admin" && "bg-amber-50 text-amber-700"
                      )}>
                        <Link href="/admin" className="flex font-medium items-center gap-2 w-full" prefetch={false}>
                          <ShoppingBag className="w-4 h-4 text-amber-500" />
                          Admin Dashboard
                        </Link>
                      </DropdownMenuItem>
                    )}

                    <DropdownMenuItem
                      onClick={() => signOut({ callbackUrl: "/" })}
                      className="flex items-center gap-2 cursor-pointer text-destructive focus:text-destructive focus:bg-destructive/10 rounded-lg mt-1"
                    >
                      <LogOut className="w-4 h-4" />
                      Sign Out
                    </DropdownMenuItem>
                  </div>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <>
                {/* Mobile: Show menu in dropdown when not logged in */}
                <DropdownMenu>
                  <DropdownMenuTrigger asChild className="lg:hidden">
                    <Button variant="ghost" size="icon" className="rounded-full hover:bg-amber-500/10 hover:text-amber-600" aria-label="Menu">
                      <ChevronDown className="w-5 h-5" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56 p-2 bg-background/95 backdrop-blur-md border-amber-500/20 shadow-xl shadow-amber-500/10 rounded-xl">
                    <div className="space-y-1">
                      {navLinks.map((link) => (
                        <DropdownMenuItem key={link.href} asChild className={cn(
                          "rounded-lg focus:bg-amber-500/10 focus:text-amber-700 cursor-pointer",
                          pathname === link.href && "bg-amber-50 text-amber-700"
                        )}>
                          <Link href={link.href} className="flex font-medium items-center gap-2 w-full" prefetch={true}>
                            {link.label}
                          </Link>
                        </DropdownMenuItem>
                      ))}
                      <div className="my-1 h-px bg-border/50" />
                      <DropdownMenuItem
                        onClick={() => router.push("/auth/login")}
                        className="cursor-pointer rounded-lg focus:bg-amber-500/10 focus:text-amber-700 font-medium"
                      >
                        Sign In
                      </DropdownMenuItem>
                    </div>
                  </DropdownMenuContent>
                </DropdownMenu>

                <Button
                  size="sm"
                  onClick={() => router.push("/auth/login")}
                  className="cursor-pointer rounded-full px-6 font-medium shadow-sm shadow-amber-500/20 bg-amber-500 hover:bg-amber-600 text-white hover:shadow-md transition-all hidden lg:flex"
                >
                  Sign In
                </Button>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  )
} 