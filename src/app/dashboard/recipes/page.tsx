"use client";

import { Activity, BookOpen, Compass, ChefHat, Sparkles } from "lucide-react";

export default function RecipesPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-20 px-4 sm:px-0">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold flex items-center gap-3">
          <BookOpen className="text-primary" /> AI Recipe Generation
        </h1>
        <p className="text-muted-foreground mt-2 text-sm sm:text-base">Let AI create custom healthy recipes perfectly tailored to fit your remaining daily targets.</p>
      </div>

      <div className="flex flex-col items-center justify-center p-12 bg-card border border-border shadow-md rounded-[2rem] text-center mt-12">
        <div className="w-20 h-20 bg-primary/10 text-primary flex items-center justify-center rounded-3xl mb-6">
           <ChefHat className="w-10 h-10" />
        </div>
        <h2 className="text-2xl font-bold mb-2">Comming Soon</h2>
        <p className="text-muted-foreground max-w-sm mb-6">
          This feature will analyze your current macros in the Local Storage database, identify what nutrients you are missing today (e.g. "Low Protein"), and dynamically construct a hyper-realistic recipe for you to cook right now!
        </p>
        <button className="bg-primary/20 text-primary px-6 py-3 rounded-full font-bold flex items-center gap-2">
           <Sparkles className="w-5 h-5"/> Feature Pending Approval
        </button>
      </div>
    </div>
  );
}
