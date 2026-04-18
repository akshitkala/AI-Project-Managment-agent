"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/sections/Hero";
import { Problem } from "@/components/sections/Problem";
import { Features } from "@/components/sections/Features";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <Problem />
      <Features />
      
      {/* Final CTA Strip */}
      <section className="bg-muted py-20">
        <div className="container mx-auto px-6 max-w-6xl flex shadow-sm rounded-3xl bg-card border p-12 items-center justify-between flex-wrap gap-8">
          <div className="space-y-2">
            <h2 className="text-3xl font-display leading-tight">Ready to upgrade your client intelligence?</h2>
            <p className="text-muted-foreground">Start building your client brain today.</p>
          </div>
          <div className="flex gap-4">
            <button className="h-12 px-8 rounded-xl bg-gradient-to-r from-accent to-accent-secondary text-white font-medium shadow-accent">
              Get Started for Free
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 border-t">
        <div className="container mx-auto px-6 max-w-6xl flex justify-between items-center text-sm text-muted-foreground">
          <p>© 2026 ClientIQ. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-accent transition-colors">Twitter</a>
            <a href="#" className="hover:text-accent transition-colors">Support</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
