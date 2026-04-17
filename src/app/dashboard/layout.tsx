"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { LayoutDashboard, History, Settings, LogOut, Menu, X, Leaf, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navigation = [
    { name: "Analyze", href: "/dashboard", icon: LayoutDashboard },
    { name: "History", href: "/dashboard/history", icon: History },
    { name: "AI Recipes", href: "/dashboard/recipes", icon: BookOpen },
    { name: "Settings", href: "/dashboard/settings", icon: Settings },
  ];

  const SidebarContent = () => (
    <div className="flex h-full flex-col gap-y-5 flex-grow">
      <div className="flex h-16 shrink-0 items-center px-6 gap-3 pt-4">
        <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white">
          <Sparkles size={18} />
        </div>
        <span className="text-xl font-bold text-white tracking-tight">MacroAI</span>
      </div>
      <nav className="flex flex-1 flex-col px-4 pt-4">
        <ul role="list" className="flex flex-1 flex-col gap-y-2">
          <li>
            <ul role="list" className="space-y-2">
              {navigation.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className={`
                        group flex gap-x-3 rounded-xl p-3 text-sm leading-6 font-medium transition-all
                        ${isActive 
                          ? 'bg-primary/10 text-primary border border-primary/20 shadow-[inset_0_0_20px_rgba(139,92,246,0.1)]' 
                          : 'text-white/60 hover:text-white hover:bg-white/5 border border-transparent'
                        }
                      `}
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      <item.icon
                        className={`h-5 w-5 shrink-0 ${isActive ? 'text-primary' : 'text-white/40 group-hover:text-white/80'}`}
                        aria-hidden="true"
                      />
                      {item.name}
                      {isActive && (
                        <motion.div 
                          layoutId="sidebar-active-indicator" 
                          className="absolute left-0 w-1 h-8 bg-primary rounded-r-md" 
                        />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </li>
          <li className="mt-auto pb-4">
            <Link
              href="/"
              className="group flex gap-x-3 rounded-xl p-3 text-sm leading-6 font-medium text-red-400 hover:bg-red-400/10 hover:text-red-300 transition-all"
            >
              <LogOut className="h-5 w-5 shrink-0" aria-hidden="true" />
              Sign out
            </Link>
          </li>
        </ul>
      </nav>
    </div>
  );

  return (
    <div className="min-h-screen bg-neutral-950 flex">
      {/* Mobile menu button */}
      <div className="fixed top-0 z-40 flex h-16 w-full shrink-0 items-center justify-between gap-x-4 border-b border-white/10 bg-black/50 glass px-4 shadow-sm sm:gap-x-6 sm:px-6 lg:hidden">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white">
            <Sparkles size={18} />
          </div>
          <span className="text-xl font-bold text-white tracking-tight">MacroAI</span>
        </div>
        <Button variant="ghost" size="icon" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X className="text-white" /> : <Menu className="text-white" />}
        </Button>
      </div>

      {/* Static sidebar for desktop */}
      <div className="hidden lg:fixed lg:inset-y-0 lg:z-50 lg:flex lg:w-72 lg:flex-col relative">
        <div className="absolute inset-0 bg-black/40 backdrop-blur-3xl border-r border-white/10 z-0"></div>
        <div className="absolute inset-y-0 right-[-1px] w-[1px] bg-gradient-to-b from-transparent via-primary/50 to-transparent"></div>
        <div className="flex grow flex-col gap-y-5 overflow-y-auto relative z-10">
          <SidebarContent />
        </div>
      </div>

      <main className="flex-1 lg:pl-72 relative">
        {/* Background glow for main area */}
        <div className="absolute top-0 right-0 w-[40rem] h-[40rem] bg-indigo-500/10 rounded-full mix-blend-screen filter blur-[100px] pointer-events-none"></div>
        
        <div className="p-4 sm:p-6 lg:p-8 pt-24 lg:pt-8 relative z-10">
          {children}
        </div>
      </main>

      {/* Mobile Sidebar Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setIsMobileMenuOpen(false)} />
          <motion.div 
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            className="fixed inset-y-0 left-0 w-72 bg-neutral-900 border-r border-white/10 glass-panel"
          >
            <SidebarContent />
          </motion.div>
        </div>
      )}
    </div>
  );
}
