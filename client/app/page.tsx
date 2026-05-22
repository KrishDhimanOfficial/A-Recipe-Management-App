'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import {
  ChefHat,
  ArrowRight,
  BookOpen,
  LayoutDashboard,
  Search,
  Clock,
  Tags,
  Users,
  Star,
  CheckCircle2
} from 'lucide-react'
import { ModeToggle } from '@/components/mode-toggle'
import { useSession } from 'next-auth/react'

export default function Home() {
  const [scrolled, setScrolled] = useState(false)
  const { data: session } = useSession()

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
            {session ? (
              <Link href="/dashboard">
                <Button className="cursor-pointer rounded-full px-6 shadow-sm hover:shadow-md transition-shadow">
                  Go to Dashboard
                </Button>
              </Link>
            ) : (
              <>
                <Link href="/login" className="text-sm cursor-pointer font-medium hover:text-primary transition-colors hidden md:block">
                  Log in
                </Link>
                <ModeToggle />
                <Link href="/signup">
                  <Button className="cursor-pointer rounded-full px-6 shadow-sm hover:shadow-md transition-shadow">
                    Get Started
                  </Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-32 px-6 overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-primary/20 blur-[120px] -z-10 rounded-full opacity-60 pointer-events-none" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[400px] bg-purple-500/10 blur-[100px] -z-10 rounded-full opacity-40 pointer-events-none" />

        <div className="container mx-auto max-w-6xl text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/50 border border-border text-sm mb-8 text-muted-foreground shadow-sm">
            <span className="flex h-2 w-2 rounded-full bg-primary animate-pulse"></span>
            DishDesk 2.0 is now live
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter mb-8 leading-[1.1]">
            Master Your <br />
            <span className="bg-clip-text text-transparent bg-linear-to-r from-primary via-purple-500 to-pink-500 drop-shadow-sm">
              Kitchen Chaos
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed font-light">
            The ultimate workspace for chefs and foodies. Organize recipes, plan meals, and stop losing your favorite dishes to endless bookmarks.
          </p>

          <div className="flex flex-col items-center justify-center gap-6 mb-24">
            <Link href={session ? "/dashboard" : "/signup"}>
              <Button size="lg" className="rounded-full h-14 px-8 text-lg shadow-xl shadow-primary/25 hover:shadow-primary/40 transition-all hover:-translate-y-1 group">
                {session ? "Go to Dashboard" : "Start Cooking for Free"}
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            
          </div>

          {/* App Preview / Floating Cards */}
          <div className="relative mx-auto max-w-5xl aspect-video rounded-2xl border border-white/10 bg-black/5 dark:bg-black/40 backdrop-blur-2xl shadow-2xl overflow-hidden p-1 md:p-2 ring-1 ring-white/10 group">
            <div className="absolute inset-0 bg-linear-to-br from-primary/10 via-transparent to-purple-500/10 -z-10 group-hover:opacity-100 transition-opacity duration-700 opacity-50" />

            <div className="w-full h-full rounded-xl overflow-hidden bg-background border flex flex-col relative z-10">
              {/* Mock UI Header */}
              <div className="flex items-center justify-between px-6 py-4 border-b bg-muted/30">
                <div className="flex items-center gap-4">
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500/80 shadow-inner" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80 shadow-inner" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80 shadow-inner" />
                  </div>
                  <div className="h-6 w-64 bg-background border rounded-md shadow-sm" />
                </div>
                <div className="flex gap-2">
                  <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center">
                    <ChefHat className="w-4 h-4 text-primary" />
                  </div>
                </div>
              </div>

              {/* Mock UI Content */}
              <div className="flex-1 flex bg-secondary/10">
                {/* Mock Sidebar */}
                <div className="w-64 border-r bg-background/50 hidden md:block p-4 space-y-4">
                  <div className="h-8 w-3/4 bg-secondary rounded-md" />
                  <div className="h-8 w-full bg-primary/10 text-primary flex items-center px-3 rounded-md border border-primary/20 font-medium text-sm">All Recipes</div>
                  <div className="h-8 w-5/6 bg-secondary/50 rounded-md" />
                  <div className="h-8 w-4/6 bg-secondary/50 rounded-md" />
                </div>
                {/* Mock Main Content */}
                <div className="flex-1 p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 overflow-hidden">
                  {[1, 2, 3, 4, 5, 6].map((i) => (
                    <div key={i} className="bg-background rounded-xl border p-4 shadow-sm space-y-4 h-48 flex flex-col hover:-translate-y-1 transition-transform">
                      <div className="flex gap-4">
                        <div className="w-20 h-20 rounded-lg bg-secondary shrink-0" />
                        <div className="flex-1 space-y-2 py-1">
                          <div className="h-4 w-full bg-muted rounded" />
                          <div className="h-4 w-2/3 bg-muted rounded" />
                        </div>
                      </div>
                      <div className="flex-1" />
                      <div className="flex gap-2">
                        <div className="h-6 w-16 bg-primary/10 rounded-full" />
                        <div className="h-6 w-16 bg-secondary rounded-full" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How it Works Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-black tracking-tight mb-4">From link to table in seconds.</h2>
            <p className="text-lg text-muted-foreground">Stop scrolling through life stories to find the ingredients. DishDesk makes managing recipes effortless.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
            <div className="hidden md:block absolute top-1/2 left-[15%] right-[15%] h-0.5 bg-border -translate-y-1/2 z-0" />
            
            {[
              {
                step: "1",
                title: "Save Anything",
                desc: "Write it down manually or paste a link. We handle the formatting.",
                icon: <BookOpen className="w-6 h-6 text-primary" />
              },
              {
                step: "2",
                title: "Organize Quickly",
                desc: "Add categories, tags, and prep times so you can search effortlessly later.",
                icon: <Tags className="w-6 h-6 text-purple-500" />
              },
              {
                step: "3",
                title: "Cook Distraction-Free",
                desc: "View your recipes in a beautiful, magazine-like layout without ads.",
                icon: <ChefHat className="w-6 h-6 text-pink-500" />
              }
            ].map((item, i) => (
              <div key={i} className="relative z-10 flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-2xl bg-background border-2 border-border flex items-center justify-center mb-6 shadow-sm">
                  {item.icon}
                </div>
                <div className="bg-primary/10 text-primary text-xs font-bold px-3 py-1 rounded-full mb-3 uppercase tracking-wider">Step {item.step}</div>
                <h3 className="text-2xl font-bold mb-3">{item.title}</h3>
                <p className="text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 bg-secondary/30 border-y border-border">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-black tracking-tight mb-4">Everything you need. <br/> Nothing you don't.</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: <LayoutDashboard className="w-6 h-6 text-blue-500" />,
                title: "Centralized Dashboard",
                desc: "Access your entire culinary collection from one beautiful, responsive interface."
              },
              {
                icon: <Search className="w-6 h-6 text-emerald-500" />,
                title: "Lightning Fast Search",
                desc: "Find that one pasta recipe instantly by name, category, or ingredient."
              },
              {
                icon: <Tags className="w-6 h-6 text-purple-500" />,
                title: "Smart Tagging",
                desc: "Categorize by diet (Vegan, Keto) or meal type (Breakfast, Dinner)."
              },
              {
                icon: <Clock className="w-6 h-6 text-orange-500" />,
                title: "Time Management",
                desc: "Track prep time, cook time, and total time to plan your evening perfectly."
              },
              {
                icon: <Users className="w-6 h-6 text-indigo-500" />,
                title: "Serving Adjuster",
                desc: "Keep track of exactly how many people each recipe is meant to feed."
              },
              {
                icon: <CheckCircle2 className="w-6 h-6 text-rose-500" />,
                title: "Distraction-Free Reading",
                desc: "No life stories, no pop-up ads. Just the ingredients and instructions."
              }
            ].map((feature, i) => (
              <div key={i} className="group p-8 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all hover:shadow-xl hover:-translate-y-1">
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

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/5" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-4xl bg-primary/10 blur-[100px] -z-10 rounded-full" />
        
        <div className="container mx-auto px-6 relative z-10 text-center">
          <h2 className="text-4xl md:text-6xl font-black tracking-tight mb-6">Ready to upgrade your kitchen?</h2>
          <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">Join thousands of others organizing their culinary life with DishDesk. It takes less than 30 seconds to sign up.</p>
          <Link href={session ? "/dashboard" : "/signup"}>
            <Button size="lg" className="rounded-full h-16 px-10 text-xl shadow-2xl shadow-primary/30 hover:-translate-y-1 transition-transform">
              {session ? "Go to Dashboard" : "Get Started for Free"}
            </Button>
          </Link>
          {!session && <p className="text-sm text-muted-foreground mt-4">No credit card required.</p>}
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 border-t border-border bg-background">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            <div className="col-span-2">
              <div className="flex items-center gap-2 font-bold text-xl mb-4">
                <ChefHat className="w-6 h-6 text-primary" />
                DishDesk
              </div>
              <p className="text-muted-foreground max-w-sm mb-6">
                The modern workspace for recipes. Save, organize, and cook without the clutter.
              </p>
            </div>
          </div>
          <div className="pt-8 border-t border-border/50 text-center text-sm text-muted-foreground flex flex-col md:flex-row justify-between items-center gap-4">
            <p>© {new Date().getFullYear()} DishDesk Inc. All rights reserved.</p>
            <div className="flex gap-4">
              {/* Placeholder social icons */}
              <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center hover:bg-primary/20 transition-colors cursor-pointer">X</div>
              <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center hover:bg-primary/20 transition-colors cursor-pointer">IG</div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
