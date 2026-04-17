"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Activity, ArrowRight, Loader2, Calendar, Trash2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function HistoryPage() {
  const [history, setHistory] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Read from client-side temporary database (localStorage)
    const localHistoryStr = localStorage.getItem("user_scan_history");
    let localHistory = [];
    if (localHistoryStr) {
      try {
        localHistory = JSON.parse(localHistoryStr);
      } catch (e) {
        console.error("Failed to parse history");
      }
    }
    
    // Sort array descending (newest first)
    localHistory.sort((a: any, b: any) => new Date(b.date).getTime() - new Date(a.date).getTime());
    
    setHistory(localHistory);
    setLoading(false);
  }, []);

  const clearHistory = () => {
    localStorage.removeItem("user_scan_history");
    localStorage.removeItem("today_calories_consumed");
    setHistory([]);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <Loader2 className="w-8 h-8 text-primary animate-spin" />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-20">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-3">
            <Activity className="text-primary" /> Tracking History
          </h1>
          <p className="text-muted-foreground mt-2">View your past food entries stored securely on your local device browser.</p>
        </div>
        {history.length > 0 && (
           <Button variant="outline" onClick={clearHistory} className="text-destructive border-destructive/30 hover:bg-destructive/10">
              <Trash2 className="w-4 h-4 mr-2" /> Clear All Data
           </Button>
        )}
      </div>

      <div className="grid gap-4">
        {history.map((entry, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: Math.min(idx * 0.05, 0.5) }}
          >
            <Card className="glass shadow-sm hover:shadow-md transition-all">
              <CardContent className="p-6 flex flex-col sm:flex-row items-center justify-between gap-6">
                <div className="flex items-center gap-6 w-full sm:w-auto">
                  <div className="w-16 h-16 rounded-xl bg-muted flex items-center justify-center border border-border">
                    <Calendar className="w-6 h-6 text-muted-foreground" />
                  </div>
                  <div>
                    <h3 className="font-medium text-lg">
                      {new Date(entry.date).toLocaleString("en-US", { weekday: 'short', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                    </h3>
                    <p className="text-muted-foreground flex flex-wrap gap-2 text-sm mt-2">
                       {entry.items?.map((it: any, i: number) => (
                         <span key={i} className="px-2 py-0.5 rounded-md bg-secondary text-secondary-foreground">{it.name} ({it.calories} kcal)</span>
                       ))}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-6 w-full sm:w-auto justify-between sm:justify-end border-t sm:border-t-0 border-border pt-4 sm:pt-0">
                  <div className="text-right">
                    <p className="text-sm text-muted-foreground">Total Logged</p>
                    <p className="text-2xl font-bold text-primary">{entry.totalCalories} <span className="text-sm font-normal text-muted-foreground">kcal</span></p>
                  </div>
                  <button className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center hover:bg-muted transition-all">
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
      
      {history.length === 0 && (
        <div className="text-center py-20 bg-card rounded-3xl border border-border shadow-sm">
          <Activity className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
          <h3 className="text-xl font-medium mb-1">No history yet</h3>
          <p className="text-muted-foreground">Start scanning food on your dashboard to see your data populate here!</p>
        </div>
      )}
    </div>
  );
}
