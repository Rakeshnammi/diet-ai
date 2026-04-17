"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Mail, Lock, Loader2, Sparkles } from "lucide-react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function LoginPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const handleDemoLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate API delay
    setTimeout(() => {
      setIsLoading(false);
      router.push("/dashboard");
    }, 1500);
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center overflow-hidden p-4">
      {/* Background Orbs */}
      <div className="absolute top-[-10%] left-[10%] w-96 h-96 bg-primary/30 rounded-full mix-blend-screen filter blur-[100px] opacity-70 animate-pulse"></div>
      <div className="absolute bottom-[-10%] right-[10%] w-[30rem] h-[30rem] bg-indigo-500/20 rounded-full mix-blend-screen filter blur-[120px] opacity-60"></div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="w-full max-w-md relative z-10"
      >
        <div className="glass-panel p-8 sm:p-12 rounded-[2.5rem] relative overflow-hidden">
          {/* Decorative shine */}
          <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-white/0 pointer-events-none" />
          
          <div className="relative z-10">
            <div className="flex justify-center mb-8">
              <div className="w-16 h-16 bg-primary/20 rounded-2xl flex items-center justify-center text-primary shadow-[0_0_30px_-5px_rgba(139,92,246,0.6)]">
                <Sparkles size={32} />
              </div>
            </div>
            
            <h2 className="text-3xl font-extrabold text-white text-center tracking-tight mb-2">Welcome Back</h2>
            <p className="text-white/60 text-center mb-8 text-sm">Enter your credentials to access your dashboard</p>

            <form onSubmit={handleDemoLogin} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-white/80 ml-1">Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40 h-5 w-5" />
                  <Input 
                    id="email" 
                    type="email" 
                    placeholder="demo@example.com" 
                    required 
                    className="pl-10 bg-white/5 border-white/10 text-white placeholder:text-white/30 h-12 rounded-xl focus-visible:ring-primary focus-visible:ring-offset-0 focus-visible:border-primary/50 transition-all"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between ml-1">
                  <Label htmlFor="password" className="text-white/80">Password</Label>
                  <a href="#" className="text-xs text-primary hover:text-primary/80 transition-colors">Forgot password?</a>
                </div>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40 h-5 w-5" />
                  <Input 
                    id="password" 
                    type="password" 
                    placeholder="••••••••" 
                    required 
                    className="pl-10 bg-white/5 border-white/10 text-white placeholder:text-white/30 h-12 rounded-xl focus-visible:ring-primary focus-visible:ring-offset-0 focus-visible:border-primary/50 transition-all"
                  />
                </div>
              </div>

              <Button 
                type="submit" 
                disabled={isLoading}
                className="w-full h-12 rounded-xl bg-primary hover:bg-primary/90 text-white font-medium text-lg shadow-[0_0_30px_-5px_rgba(139,92,246,0.5)] flex items-center justify-center gap-2 group transition-all"
              >
                {isLoading ? (
                  <Loader2 className="animate-spin h-5 w-5" />
                ) : (
                  <>
                    Sign In
                    <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </Button>
            </form>

            <div className="mt-8 text-center text-sm text-white/50">
              Don't have an account? <a href="#" className="text-primary hover:underline">Sign up</a>
            </div>
            
            <div className="mt-6 pt-6 border-t border-white/10 text-center">
              <p className="text-xs text-white/40 uppercase tracking-wider mb-4">Or continue with</p>
              <div className="flex gap-4">
                <Button variant="outline" type="button" className="w-full glass bg-white/5 hover:bg-white/10 border-white/10 text-white/80 h-12 rounded-xl">
                  Google
                </Button>
                <Button variant="outline" type="button" className="w-full glass bg-white/5 hover:bg-white/10 border-white/10 text-white/80 h-12 rounded-xl">
                  Apple
                </Button>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
