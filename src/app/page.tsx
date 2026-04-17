"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Leaf, Shield, CheckCircle2, MonitorSmartphone, Brain, Scale, Zap, Activity } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function LandingPage() {
  const scrollToHowItWorks = () => {
    document.getElementById("how-it-works")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main className="min-h-screen bg-background flex flex-col font-sans overflow-x-hidden">
      {/* Navigation */}
      <nav className="p-4 sm:p-6 flex justify-between items-center max-w-7xl mx-auto w-full z-50 relative">
        <div className="flex items-center gap-2">
          <Leaf className="w-8 h-8 text-primary" />
          <span className="text-xl sm:text-2xl font-bold tracking-tight">DietAI.</span>
        </div>
        <div className="flex gap-4">
          <Button variant="ghost" onClick={scrollToHowItWorks} className="font-medium hidden sm:flex">How it Works</Button>
          <Link href="/login">
             <Button className="rounded-full px-6 bg-primary text-primary-foreground font-medium hover:bg-primary/90">
                Access Dashboard
             </Button>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="flex-1 flex flex-col items-center justify-center px-4 sm:px-6 py-12 sm:py-20 text-center relative">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-5xl mx-auto flex flex-col items-center z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full border border-border bg-card/50 text-xs sm:text-sm font-medium mb-6 sm:mb-8 text-foreground/80">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            Now integrating Live Vision Architecture
          </div>
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tighter text-foreground text-balance leading-tight sm:leading-[1.1] px-2">
            Stop guessing. Let <span className="text-primary italic px-2">Vision</span> calculate your macros.
          </h1>
          <p className="mt-6 sm:mt-8 text-base sm:text-xl text-muted-foreground max-w-3xl text-balance px-4 leading-relaxed">
            DietAI is the ultimate precision-tracking platform built for individuals who take their nutrition seriously. By simply snapping a photo of your plate, our model instantly reveals the hidden calories, fats, and proteins you are consuming, keeping your physique completely in check.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mt-10 w-full sm:w-auto px-4">
            <Link href="/onboarding" className="w-full sm:w-auto">
              <Button size="lg" className="w-full sm:w-auto rounded-full px-8 py-6 sm:py-7 text-base sm:text-lg bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg transition-transform hover:-translate-y-1">
                Start Tracking Free <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
            <Button onClick={scrollToHowItWorks} size="lg" variant="outline" className="w-full sm:w-auto rounded-full px-8 py-6 sm:py-7 text-base sm:text-lg border-border hover:bg-muted font-medium bg-background">
              See the Breakdown
            </Button>
          </div>
        </motion.div>

        {/* Hero Image Showcase */}
        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }} className="w-full max-w-6xl mx-auto mt-16 sm:mt-24 px-4">
           <div className="relative aspect-[4/3] sm:aspect-video rounded-[2rem] sm:rounded-[3rem] overflow-hidden border border-border shadow-[0_20px_50px_rgba(0,0,0,0.2)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
             <Image src="/images/hero_food.png" alt="Healthy high protein bowl" fill className="object-cover" priority />
             <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/80 to-transparent"></div>
             <div className="absolute bottom-6 sm:bottom-10 left-6 sm:left-10 right-6 sm:right-10 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
                <div className="bg-background/20 backdrop-blur-md border border-white/20 p-4 sm:p-6 rounded-2xl text-white">
                  <h3 className="font-bold text-lg sm:text-xl">Salmon Quinoa Bowl</h3>
                  <p className="text-white/80 text-sm">Detected with 98% Confidence</p>
                </div>
                <div className="flex gap-2 sm:gap-4 flex-wrap">
                  <div className="bg-primary/90 text-primary-foreground px-4 sm:px-6 py-2 sm:py-3 rounded-xl font-bold flex flex-col shadow-lg backdrop-blur-md">
                    <span className="text-xs sm:text-sm font-medium opacity-80">Proteins</span>
                    <span className="text-lg sm:text-xl">42g</span>
                  </div>
                  <div className="bg-background/20 backdrop-blur-md border border-white/20 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-xl font-bold flex flex-col">
                    <span className="text-xs sm:text-sm font-medium opacity-80">Calories</span>
                    <span className="text-lg sm:text-xl">540</span>
                  </div>
                </div>
             </div>
           </div>
        </motion.div>
      </section>

      {/* Detailed How It Works Section */}
      <section id="how-it-works" className="py-20 sm:py-32 bg-muted/30 border-t border-border mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16 sm:mb-24">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/20 bg-primary/10 text-primary text-sm font-bold mb-6">
               <Zap className="w-4 h-4"/> Step by Step
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-6 text-balance">The End of Manual Logging</h2>
            <p className="text-base sm:text-lg text-muted-foreground max-w-3xl mx-auto text-balance leading-relaxed">
              We know you hate searching through thousands of barcode databases just to log an apple. With our intelligent vision system, data capture is instant. Just point, shoot, and analyze.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 sm:gap-16 items-center">
            {/* Visual Scanner Side */}
            <div className="relative aspect-square sm:aspect-[4/3] rounded-[2rem] sm:rounded-[3rem] overflow-hidden border border-border order-2 lg:order-1 shadow-xl">
               <Image src="/images/food_scan.png" alt="Scanning food macros" fill className="object-cover" />
               <div className="absolute inset-0 bg-primary/5 mix-blend-color-burn"></div>
            </div>

            {/* Text Steps Side */}
            <div className="space-y-8 sm:space-y-12 order-1 lg:order-2">
              <div className="flex gap-4 sm:gap-6">
                <div className="w-12 h-12 shrink-0 rounded-2xl bg-primary flex items-center justify-center font-bold text-primary-foreground text-xl">1</div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold mb-2">Upload the Plate</h3>
                  <p className="text-muted-foreground leading-relaxed text-sm sm:text-base">Take a highly detailed snapshot of what you are about to eat. It doesn't matter if it's a home-cooked meal or a restaurant dish. The more context, the better.</p>
                </div>
              </div>
              <div className="flex gap-4 sm:gap-6">
                <div className="w-12 h-12 shrink-0 rounded-2xl bg-muted border border-border flex items-center justify-center font-bold text-foreground text-xl">2</div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold mb-2">Live Cloud Inference</h3>
                  <p className="text-muted-foreground leading-relaxed text-sm sm:text-base">We send the image payload directly to Google's most advanced multi-modal models. It mathematically triangulates the volume of the food to estimate grams.</p>
                </div>
              </div>
              <div className="flex gap-4 sm:gap-6">
                <div className="w-12 h-12 shrink-0 rounded-2xl bg-muted border border-border flex items-center justify-center font-bold text-foreground text-xl">3</div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold mb-2">Commit to Daily Limit</h3>
                  <p className="text-muted-foreground leading-relaxed text-sm sm:text-base">The results are returned. If they fit within your daily target settings, you approve the meal and it commits to your health history instantly.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Grid */}
      <section className="py-20 sm:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4">A complete ecosystem for your body.</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            <div className="bg-muted/30 p-8 sm:p-10 rounded-3xl border border-border">
              <Activity className="w-10 h-10 text-primary mb-6" />
              <h3 className="text-xl font-bold mb-3">Daily Progress Tracking</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">Your dashboard actively watches your limits and aggressively halts you from overeating past your custom targets.</p>
            </div>
            <div className="bg-muted/30 p-8 sm:p-10 rounded-3xl border border-border">
              <Brain className="w-10 h-10 text-primary mb-6" />
              <h3 className="text-xl font-bold mb-3">AI Suggestions</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">It doesn't just calculate numbers. It suggests food combinations. Need more fats? It will tell you exactly what nuts to eat.</p>
            </div>
            <div className="bg-muted/30 p-8 sm:p-10 rounded-3xl border border-border sm:col-span-2 lg:col-span-1">
              <MonitorSmartphone className="w-10 h-10 text-primary mb-6" />
              <h3 className="text-xl font-bold mb-3">Local Privacy</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">Your entire tracking history is stored safely on your device. Zero invasive remote cloud tracking. You own your dietary data.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Target Audience Section */}
      <section className="py-20 sm:py-32 bg-foreground text-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-12 sm:gap-16 items-center">
          <div className="space-y-6 sm:space-y-8">
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">Specifically built for those who take their physique seriously.</h2>
            <p className="text-background/70 text-lg sm:text-xl leading-relaxed">
              We built DietAI specifically for humans who value their health but don't want to spend 25 minutes a day brutally searching for obscure food barcodes.
            </p>
            <ul className="space-y-4 pt-6">
              {[
                "Fitness enthusiasts tracking strict macro splits for body recomposition.",
                "Busy professionals needing instantaneous 2-second meal checks before eating at a restaurant.",
                "Weight loss journeyers who require honest daily limit coaching."
              ].map((text, i) => (
                <li key={i} className="flex gap-4 items-start">
                  <CheckCircle2 className="w-6 h-6 text-primary shrink-0 mt-1" />
                  <span className="text-background/90 text-base sm:text-lg font-medium">{text}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative mt-8 lg:mt-0">
             <div className="aspect-[4/3] rounded-[2rem] sm:rounded-[3rem] bg-black border border-white/10 shadow-2xl flex flex-col items-center justify-center p-8 sm:p-12 text-center">
                <Scale className="w-20 h-20 sm:w-24 sm:h-24 text-primary mb-6 sm:mb-8" />
                <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4">Thermodynamics</h3>
                <p className="text-white/60 text-sm sm:text-base leading-relaxed">Fat loss strictly obeys the laws of thermodynamics. If calories in &lt; calories out, you lose weight. If you don't track the 'in', you cannot reliably control the 'out'.</p>
             </div>
          </div>
        </div>
      </section>
      
      <footer className="py-12 border-t border-border text-center flex flex-col items-center gap-6">
         <div className="flex items-center gap-2">
          <Leaf className="w-6 h-6 text-primary" />
          <span className="text-lg font-bold tracking-tight">DietAI.</span>
        </div>
        <p className="text-sm text-muted-foreground">© 2026 DietAI Technologies. All rights reserved.</p>
      </footer>

    </main>
  );
}
