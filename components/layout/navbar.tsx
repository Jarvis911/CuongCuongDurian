"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  ShoppingCart,
  Stethoscope,
  ChevronDown,
  BookOpen,
  Sprout,
  Bug,
  CalendarDays,
  Package
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
} from "@/components/ui/sheet";

const navLinks = [
  { name: "Trang chủ", href: "/" },
  { name: "Wiki", href: "/wiki", hasDropdown: true },
  { name: "AI Doctor", href: "/ai-doctor" },
  { name: "Shop", href: "/shop" },
];

const wikiSubLinks = [
  {
    name: "Thư viện Wiki",
    href: "/wiki",
    icon: BookOpen,
    desc: "Tổng quan kiến thức"
  },
  {
    name: "Giống Sầu Riêng",
    href: "/wiki#giong",
    icon: Sprout,
    desc: "Ri6, Monthong, Musang King..."
  },
  {
    name: "Sâu Bệnh Hại",
    href: "/wiki/benh",
    icon: Bug,
    desc: "Tra cứu & điều trị"
  },
  {
    name: "Quy Trình Chăm Sóc",
    href: "/wiki/quy-trinh",
    icon: CalendarDays,
    desc: "Lịch canh tác theo mùa"
  },
  {
    name: "Vật Tư & Phân Bón",
    href: "/wiki/vat-tu",
    icon: Package,
    desc: "Thuốc, phân, thiết bị"
  },
];

export default function Navbar() {
  const [wikiDropdownOpen, setWikiDropdownOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-white/70 backdrop-blur-xl border-b border-white/20 shadow-lg">
      <div className="container px-4 h-16 flex items-center justify-between">
        {/* LOGO */}
        <Link href="/" className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center shadow-lg">
            <span className="text-primary-foreground font-bold text-lg">🥭</span>
          </div>
          <span className="text-xl font-bold tracking-tight text-foreground">
            Sầu Riêng <span className="text-primary">Wiki</span>
          </span>
        </Link>

        {/* DESKTOP NAV */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <div
              key={link.name}
              className="relative"
              onMouseEnter={() => link.hasDropdown && setWikiDropdownOpen(true)}
              onMouseLeave={() => link.hasDropdown && setWikiDropdownOpen(false)}
            >
              <Link
                href={link.href}
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary hover:font-semibold flex items-center gap-1"
              >
                {link.name}
                {link.hasDropdown && (
                  <ChevronDown className={`h-4 w-4 transition-transform ${wikiDropdownOpen ? "rotate-180" : ""}`} />
                )}
              </Link>

              {/* Wiki Dropdown */}
              {link.hasDropdown && (
                <AnimatePresence>
                  {wikiDropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      transition={{ duration: 0.2 }}
                      className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-72 bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/50 overflow-hidden"
                    >
                      <div className="p-2">
                        {wikiSubLinks.map((subLink) => {
                          const Icon = subLink.icon;
                          return (
                            <Link
                              key={subLink.href}
                              href={subLink.href}
                              className="flex items-start gap-3 p-3 rounded-xl hover:bg-primary/5 transition-colors group"
                            >
                              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                                <Icon className="h-5 w-5 text-primary" />
                              </div>
                              <div>
                                <p className="font-medium text-foreground group-hover:text-primary transition-colors">
                                  {subLink.name}
                                </p>
                                <p className="text-xs text-muted-foreground">
                                  {subLink.desc}
                                </p>
                              </div>
                            </Link>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              )}
            </div>
          ))}
        </nav>

        {/* ACTIONS (Cart & CTA) */}
        <div className="hidden md:flex items-center gap-3">
          <Button variant="ghost" size="icon" className="hover:text-primary" asChild>
            <Link href="/shop">
              <ShoppingCart className="h-5 w-5" />
            </Link>
          </Button>
          <Button asChild className="rounded-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold">
            <Link href="/ai-doctor">
              <Stethoscope className="mr-2 h-4 w-4" /> AI Doctor
            </Link>
          </Button>
        </div>

        {/* MOBILE MENU (Hamburger) */}
        <div className="md:hidden flex items-center gap-2">
          <Button variant="ghost" size="icon" className="mr-2" asChild>
            <Link href="/shop">
              <ShoppingCart className="h-5 w-5" />
            </Link>
          </Button>

          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="border-none bg-transparent">
                <Menu className="h-6 w-6 text-primary" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-background/95 backdrop-blur-xl">
              <SheetTitle className="text-left text-primary font-bold mb-6">Menu</SheetTitle>
              <nav className="flex flex-col gap-4 mt-4">
                {navLinks.map((link) => (
                  <div key={link.name}>
                    <Link
                      href={link.href}
                      className="text-lg font-medium text-foreground hover:text-primary transition-colors"
                    >
                      {link.name}
                    </Link>

                    {/* Mobile Wiki Sub-links */}
                    {link.hasDropdown && (
                      <div className="ml-4 mt-2 space-y-2">
                        {wikiSubLinks.slice(1).map((subLink) => {
                          const Icon = subLink.icon;
                          return (
                            <Link
                              key={subLink.href}
                              href={subLink.href}
                              className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                            >
                              <Icon className="h-4 w-4" />
                              {subLink.name}
                            </Link>
                          );
                        })}
                      </div>
                    )}
                  </div>
                ))}
                <div className="h-px bg-border my-2"></div>
                <Button asChild className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-bold">
                  <Link href="/ai-doctor">
                    <Stethoscope className="mr-2 h-4 w-4" /> Thử AI Doctor
                  </Link>
                </Button>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
