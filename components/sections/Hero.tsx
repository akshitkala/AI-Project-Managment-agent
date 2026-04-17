"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

const easeOut = [0.16, 1, 0.3, 1];

export function Hero() {
  return (
    <section className="relative overflow-hidden py-28 lg:py-44">
      {/* Background Glow */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2" />

      <div className="container mx-auto px-6 max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-12 items-center">
          
          {/* Text Column */}
          <motion.div 
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: easeOut }}
            className="space-y-8 text-center lg:text-left"
          >
            <Badge>Client Intelligence Platform</Badge>
            
            <h1 className="text-5xl md:text-[5.25rem] leading-[1.05] tracking-tight">
              Your client brain, <br />
              <div className="relative inline-block mt-2">
                <span className="gradient-text">always online.</span>
                <div className="absolute -bottom-2 left-0 h-3 w-full rounded-sm bg-gradient-to-r from-accent/15 to-accent-secondary/10" />
              </div>
            </h1>
            
            <p className="text-muted-foreground text-lg md:text-xl max-w-lg mx-auto lg:mx-0 leading-relaxed">
              Automate client memory. Extract preferences, track deadlines, and ask anything—stored forever in your personal intelligence layer.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
              <Button size="lg" className="group">
                Start for free
                <motion.span 
                  className="ml-2"
                  animate={{ x: [0, 4, 0] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                >
                  →
                </motion.span>
              </Button>
              <Button size="lg" variant="secondary">
                See how it works
              </Button>
            </div>
          </motion.div>

          {/* Graphic Column */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative h-[400px] md:h-[500px] hidden lg:block"
          >
            {/* Rotating Ring */}
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
                className="w-[380px] h-[380px] rounded-full border border-dashed border-accent/30"
              />
            </div>

            {/* Floating Cards */}
            <motion.div 
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-1/4 right-[10%] w-60 p-6 bg-card border rounded-2xl shadow-xl z-20"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center text-accent">
                  ✦
                </div>
                <div className="space-y-1">
                  <div className="w-20 h-2 rounded bg-muted" />
                  <div className="w-12 h-1.5 rounded bg-muted/50" />
                </div>
              </div>
              <div className="space-y-2">
                <div className="w-full h-2 rounded bg-muted/60" />
                <div className="w-[80%] h-2 rounded bg-muted/60" />
              </div>
            </motion.div>

            <motion.div 
              animate={{ y: [0, 15, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              className="absolute bottom-1/4 left-0 w-52 p-6 bg-card border rounded-2xl shadow-lg z-10"
            >
              <div className="w-full aspect-video rounded-lg bg-gradient-to-br from-accent/5 to-accent-secondary/5 mb-4" />
              <div className="w-full h-2 rounded bg-muted/60" />
            </motion.div>

            {/* Accent Block */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-accent rounded-3xl rotate-12 shadow-accent opacity-10" />
            <div className="absolute bottom-[20%] right-[20%] w-12 h-12 bg-accent-secondary rounded-xl -rotate-12 blur-sm opacity-20" />
          </motion.div>

        </div>
      </div>
    </section>
  );
}
