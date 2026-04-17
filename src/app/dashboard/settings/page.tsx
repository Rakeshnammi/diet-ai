"use client";

import { motion } from "framer-motion";
import { Settings as SettingsIcon, Save, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function SettingsPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      <div>
        <h1 className="text-3xl font-bold text-white flex items-center gap-3">
          <SettingsIcon className="text-primary" /> Profile & Goals
        </h1>
        <p className="text-white/60 mt-2">Adjust your physical data and macro targets so the AI can provide personalized suggestions.</p>
      </div>

      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <Card className="glass-panel border-white/10 bg-white/5 relative overflow-hidden">
          <CardContent className="p-8 space-y-8">
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-white">Daily Targets</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm text-white/70 ml-1">Calorie Goal (kcal)</label>
                  <Input type="number" defaultValue="2500" className="bg-black/20 border-white/10 text-white h-12 rounded-xl" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm text-white/70 ml-1">Diet Preference</label>
                  <select className="w-full bg-black/20 border-white/10 text-white h-12 rounded-xl px-3 outline-none focus:ring-2 focus:ring-primary">
                    <option value="balanced">Balanced</option>
                    <option value="high-protein">High Protein (Muscle Gain)</option>
                    <option value="low-carb">Low Carb (Keto)</option>
                    <option value="vegan">Vegan</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="space-y-4 pt-6 border-t border-white/10">
              <h3 className="text-xl font-semibold text-white">Macro Ratio Preference</h3>
              <div className="p-4 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-200 text-sm flex gap-3">
                <Info className="w-5 h-5 shrink-0 text-blue-400 mt-0.5" />
                <p>The AI Coach uses these preferences to suggest food alternatives. If you want more protein, it will recommend adding egg whites or whey to your meals.</p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <label className="text-sm text-white/70 ml-1">Protein (%)</label>
                  <Input type="number" defaultValue="30" min="0" max="100" className="bg-black/20 border-white/10 text-white h-12 rounded-xl" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm text-white/70 ml-1">Carbs (%)</label>
                  <Input type="number" defaultValue="45" min="0" max="100" className="bg-black/20 border-white/10 text-white h-12 rounded-xl" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm text-white/70 ml-1">Fats (%)</label>
                  <Input type="number" defaultValue="25" min="0" max="100" className="bg-black/20 border-white/10 text-white h-12 rounded-xl" />
                </div>
              </div>
            </div>

            <div className="pt-6">
              <Button className="h-12 px-8 rounded-xl bg-primary hover:bg-primary/90 text-white shadow-[0_0_20px_-5px_rgba(139,92,246,0.5)] font-medium text-lg flex items-center gap-2">
                <Save className="w-5 h-5" />
                Update Preferences
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
