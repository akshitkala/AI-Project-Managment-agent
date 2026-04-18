"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { Menu, X, BrainCircuit, LogOut, LayoutDashboard } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { createClient } from "@/lib/supabase/client";
import { User } from "@supabase/supabase-js";
import { useRouter } from "next/navigation";

const NAV_LINKS = [
  { name: "Product", href: "#" },
  { name: "Features", href: "#features" },
  { name: "Pricing", href: "#" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const supabase = createClient();
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const getUser = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      setUser(session?.user ?? null);
    };

    getUser();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, [supabase.auth]);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    router.push("/");
    router.refresh();
  };

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out px-6",
        isScrolled 
          ? "py-3 glassmorphism shadow-sm border-b border-white/10" 
          : "py-6 bg-transparent"
      )}
    >
      <div className="container mx-auto max-w-6xl flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 rounded-xl bg-accent flex items-center justify-center text-white shadow-accent group-hover:scale-110 transition-transform">
            <BrainCircuit size={24} />
          </div>
          <span className="text-xl font-display tracking-tight">
            Client<span className="text-accent">IQ</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-muted-foreground hover:text-accent transition-colors"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-6">
          {user ? (
            <>
              <Link href="/dashboard" className="text-sm font-medium hover:text-accent transition-colors flex items-center gap-2">
                <LayoutDashboard size={16} />
                Dashboard
              </Link>
              <Button 
                variant="ghost" 
                size="sm" 
                className="px-6 rounded-xl border-accent/20 hover:bg-accent/5 hover:text-accent flex items-center gap-2"
                onClick={handleSignOut}
              >
                <LogOut size={16} />
                Sign Out
              </Button>
            </>
          ) : (
            <>
              <Link href="/login" className="text-sm font-medium hover:text-accent transition-colors">
                Log in
              </Link>
              <Link
                href="/login?signup=true"
                className="inline-flex items-center justify-center h-9 px-6 text-sm rounded-xl transition-all active:scale-[0.98] hover:-translate-y-0.5 bg-gradient-to-r from-accent to-accent-secondary text-white shadow-accent hover:shadow-accent-lg hover:brightness-110"
              >
                Get Started
              </Link>
            </>
          )}
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden p-2 text-muted-foreground hover:text-foreground transition-colors"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-6 right-6 md:hidden glassmorphism mt-4 rounded-3xl overflow-hidden border border-white/20 shadow-2xl"
          >
            <div className="flex flex-col gap-4 p-8">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-lg font-medium hover:text-accent transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <hr className="border-border/50 my-2" />
              <div className="flex flex-col gap-4">
                {user ? (
                  <>
                    <Link
                      href="/dashboard"
                      className="text-lg font-medium hover:text-accent transition-colors flex items-center gap-2"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <LayoutDashboard size={20} />
                      Dashboard
                    </Link>
                    <Button 
                      variant="ghost"
                      className="w-full py-6 text-lg rounded-2xl border-accent/20 flex items-center gap-2"
                      onClick={() => {
                        handleSignOut();
                        setMobileMenuOpen(false);
                      }}
                    >
                      <LogOut size={20} />
                      Sign Out
                    </Button>
                  </>
                ) : (
                  <>
                    <Link
                      href="/login"
                      className="text-lg font-medium hover:text-accent transition-colors"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      Log in
                    </Link>
                    <Link
                      href="/login?signup=true"
                      onClick={() => setMobileMenuOpen(false)}
                      className="inline-flex items-center justify-center w-full py-6 text-lg rounded-2xl transition-all active:scale-[0.98] hover:-translate-y-0.5 bg-gradient-to-r from-accent to-accent-secondary text-white shadow-accent hover:shadow-accent-lg hover:brightness-110"
                    >
                      Get Started
                    </Link>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
