'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import {
  ChefHat,
  ArrowRight,
  Share2,
  BookOpen,
  LayoutDashboard
} from 'lucide-react'
import { ModeToggle } from '@/components/mode-toggle'

export default function Home() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden selection:bg-primary/20">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-background/80 backdrop-blur-md border-b' : 'bg-transparent'
        }`}>
        <div className="container mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold text-xl tracking-tight">
            <div className="p-2 bg-primary/10 rounded-lg">
              <ChefHat className="w-6 h-6 text-primary" />
            </div>
            DishDesk
          </div>
          <div className="flex items-center gap-4">
            <Link href="/login" className="text-sm cursor-pointer font-medium hover:text-primary transition-colors hidden md:block">
              Log in
            </Link>
            <ModeToggle />
            <Link href="/signup">
              <Button className="cursor-pointer rounded-full px-6">
                Get Started
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-6">
        {/* Background Gradients */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-primary/20 blur-[120px] -z-10 rounded-full opacity-50 pointer-events-none" />

        <div className="container mx-auto max-w-6xl text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/50 border border-border mb-8 animate-fade-in-up">
            <span className="flex h-2 w-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-sm font-medium text-muted-foreground">v2.0 is now live</span>
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight mb-8 leading-[1.1]">
            Master Your <br />
            <span className="bg-clip-text text-transparent bg-linear-to-r from-primary via-purple-500 to-pink-500">
              Kitchen Chaos
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto mb-12 leading-relaxed">
            The ultimate workspace for chefs and foodies. Organize recipes, plan meals, and share your culinary journey with the world.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20">
            <Link href="/dashboard">
              <Button size="lg" className="rounded-full h-14 px-8 text-lg shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all">
                Start Cooking Now
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>

          {/* App Preview / Floating Cards */}
          <div className="relative mx-auto max-w-5xl aspect-video rounded-xl border bg-card/50 backdrop-blur-xl shadow-2xl overflow-hidden p-4 md:p-8">
            <div className="absolute inset-0 bg-linear-to-br from-primary/5 to-purple-500/5 -z-10" />

            {/* Mock UI Header */}
            <div className="flex items-center gap-4 mb-6 border-b border-border/50 pb-4">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
              </div>
              <div className="h-6 w-full max-w-sm bg-secondary rounded-full opacity-50" />
            </div>

            {/* Mock UI Content */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="col-span-1 space-y-4">
                <div className="h-32 bg-secondary/50 rounded-lg animate-pulse" />
                <div className="h-32 bg-secondary/50 rounded-lg animate-pulse delay-100" />
                <div className="h-32 bg-secondary/50 rounded-lg animate-pulse delay-200" />
              </div>
              <div className="col-span-2 bg-secondary/30 rounded-lg p-6 border border-border/50">
                <div className="h-8 w-1/3 bg-primary/20 rounded-lg mb-4" />
                <div className="space-y-3">
                  <div className="h-4 w-full bg-muted rounded animate-pulse" />
                  <div className="h-4 w-5/6 bg-muted rounded animate-pulse delay-75" />
                  <div className="h-4 w-4/6 bg-muted rounded animate-pulse delay-150" />
                </div>
                <div className="mt-8 grid grid-cols-2 gap-4">
                  <div className="h-24 bg-card rounded border border-border/50" />
                  <div className="h-24 bg-card rounded border border-border/50" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 bg-secondary/20 border-t border-border">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                icon: <LayoutDashboard className="w-8 h-8 text-blue-500" />,
                title: "Centralized Hub",
                desc: "Keep all your recipes in one beautiful, searchable dashboard."
              },
              {
                icon: <BookOpen className="w-8 h-8 text-pink-500" />,
                title: "Smart Organization",
                desc: "Categorize, tag, and filter your recipes with powerful tools."
              }
            ].map((feature, i) => (
              <div key={i} className="group p-8 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all hover:shadow-lg hover:-translate-y-1">
                <div className="mb-6 p-4 rounded-xl bg-secondary w-fit group-hover:bg-primary/10 transition-colors">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-border bg-background">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2 font-bold">
            <ChefHat className="w-5 h-5" />
            DishDesk
          </div>
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} DishDesk. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  )
}
