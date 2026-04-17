"use client";

import { useState, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { UploadCloud, Loader2, Search, Zap, Target, Sparkles, AlertCircle, TrendingUp, PlusCircle, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function DashboardPage() {
  const [dragActive, setDragActive] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [imageBase64, setImageBase64] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  
  // Results hold the API response but aren't committed to daily tally yet.
  const [results, setResults] = useState<any | null>(null);
  const [errorStatus, setErrorStatus] = useState<string | null>(null);

  // User context & Daily Tracking
  const [userContext, setUserContext] = useState({ weight: "", activityLevel: "", goal: "" });
  const [dailyGoal, setDailyGoal] = useState(2500);
  const [caloriesConsumedToday, setCaloriesConsumedToday] = useState(0);

  useEffect(() => {
    const weight = localStorage.getItem("user_weight") || "70";
    const activity = localStorage.getItem("user_activityLevel") || "moderate";
    const goal = localStorage.getItem("user_goal") || "maintain";
    const target = parseInt(localStorage.getItem("user_calorie_target") || "2500", 10);
    const consumed = parseInt(localStorage.getItem("today_calories_consumed") || "0", 10);
    
    setUserContext({ weight, activityLevel: activity, goal });
    setDailyGoal(target);
    setCaloriesConsumedToday(consumed);
  }, []);

  const commitMealToDailyLog = () => {
    if (!results) return;
    
    // 1. Commit to Daily Total
    const total = caloriesConsumedToday + results.totalCalories;
    setCaloriesConsumedToday(total);
    localStorage.setItem("today_calories_consumed", total.toString());

    // 2. Commit to History Array
    const historyStr = localStorage.getItem("user_scan_history");
    let history = historyStr ? JSON.parse(historyStr) : [];
    history.push({
      date: new Date().toISOString(),
      ...results
    });
    localStorage.setItem("user_scan_history", JSON.stringify(history));

    // Reset UI back to clean sweep
    resetAnalysis();
  };

  const [manualFood, setManualFood] = useState("");
  const [isSearching, setIsSearching] = useState(false);

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault(); e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") setDragActive(true);
    else if (e.type === "dragleave") setDragActive(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault(); e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) handleFile(e.dataTransfer.files[0]);
  }, []);

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) handleFile(e.target.files[0]);
  }, []);

  const handleFile = (file: File) => {
    setSelectedImage(URL.createObjectURL(file));
    setResults(null); 
    setErrorStatus(null);
    const reader = new FileReader();
    reader.onload = (e) => setImageBase64(e.target?.result as string);
    reader.readAsDataURL(file);
  };

  const executeAnalysis = async (payload: any) => {
    try {
      const response = await fetch("/api/analyze-food", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!response.ok) throw new Error(await response.text());
      const data = await response.json();
      setResults(data);
    } catch (error: any) {
      console.error("API Failed", error);
      setErrorStatus(error.message || "Failed to analyze food. Ensure Gemini API key is valid.");
    }
  };

  const handleManualSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!manualFood.trim()) return;
    setIsSearching(true); setErrorStatus(null);
    await executeAnalysis({ textInput: manualFood, weight: userContext.weight, activityLevel: userContext.activityLevel, goal: userContext.goal });
    setIsSearching(false); setManualFood("");
  };

  const analyzeImage = async () => {
    if (!imageBase64) return;
    setIsAnalyzing(true); setErrorStatus(null);
    await executeAnalysis({ image: imageBase64, weight: userContext.weight, activityLevel: userContext.activityLevel, goal: userContext.goal });
    setIsAnalyzing(false);
  };

  const resetAnalysis = () => {
    setSelectedImage(null); setImageBase64(null); setResults(null); setErrorStatus(null);
  };

  const overLimit = caloriesConsumedToday > dailyGoal;

  return (
    <div className="max-w-4xl mx-auto space-y-6 sm:space-y-8 pb-16 px-2 sm:px-0">
      {/* Daily Progress Widget */}
      <div className="glass-panel p-5 sm:p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 sm:gap-6 w-full">
        <div className="w-full sm:w-auto">
           <h2 className="text-lg sm:text-xl font-bold flex items-center gap-2"><TrendingUp className="text-primary w-5 h-5"/> Daily Tracking</h2>
           <p className="text-muted-foreground text-xs sm:text-sm mt-1">Keep track of your intake vs. your target.</p>
        </div>
        <div className="text-left sm:text-right flex flex-col items-start sm:items-end w-full sm:w-auto border-t sm:border-t-0 border-border pt-4 sm:pt-0">
           <div className={`text-3xl sm:text-4xl font-extrabold tracking-tighter ${overLimit ? "text-destructive" : "text-foreground"}`}>
             {caloriesConsumedToday} <span className="text-base sm:text-lg font-medium text-muted-foreground">/ {dailyGoal} kcal</span>
           </div>
           {overLimit && (
             <div className="mt-2 bg-destructive/10 border border-destructive/30 text-destructive text-xs sm:text-sm px-3 py-2 rounded-xl font-bold max-w-[300px] sm:max-w-md">
               Today calories is more than enough. Do not eat more calories today.
             </div>
           )}
        </div>
      </div>

      {errorStatus && (
        <div className="p-4 rounded-xl bg-destructive/10 border border-destructive/30 text-destructive flex gap-3 text-sm font-medium">
          <AlertCircle className="w-5 h-5 shrink-0" />
          <span className="break-all">{errorStatus}</span>
        </div>
      )}

      <AnimatePresence mode="wait">
        {!selectedImage && !results && (
          <motion.div key="input-section" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className={`relative border-2 border-dashed rounded-3xl p-6 sm:p-8 transition-all duration-300 min-h-[300px] flex flex-col justify-center ${dragActive ? "border-primary bg-primary/5" : "border-border hover:border-foreground/20 bg-card/50"}`} onDragEnter={handleDrag} onDragLeave={handleDrag} onDragOver={handleDrag} onDrop={handleDrop}>
              <input type="file" id="file-upload" accept="image/*" className="absolute inset-0 w-full h-full opacity-0 cursor-pointer object-cover hidden" onChange={handleChange} />
              <div className="flex flex-col items-center text-center space-y-4 pointer-events-none">
                <div className={`p-4 rounded-2xl transition-colors ${dragActive ? "bg-primary/20 text-primary" : "bg-muted text-muted-foreground"}`}><UploadCloud size={40} /></div>
                <div>
                  <h3 className="font-semibold mb-1 text-base sm:text-lg">Scan Plate</h3>
                  <p className="text-muted-foreground text-xs sm:text-sm mb-4">Snap a picture of your meal.</p>
                  <label htmlFor="file-upload" className="pointer-events-auto inline-block rounded-xl bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground cursor-pointer shadow-sm hover:opacity-90 w-full sm:w-auto">Browse Camera</label>
                </div>
              </div>
            </div>

            <div className="bg-card/50 border border-border p-6 sm:p-8 rounded-3xl min-h-[300px] flex flex-col justify-center">
              <div className="mb-6">
                <div className="w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center mb-4"><Search size={24} /></div>
                <h3 className="font-semibold mb-1 text-base sm:text-lg">Manual Entry</h3>
                <p className="text-muted-foreground text-xs sm:text-sm mb-2">Type what you ate (e.g. "2 slices of pizza")</p>
              </div>
              <form onSubmit={handleManualSearch} className="space-y-4 flex flex-col">
                <Input placeholder="Describe your meal..." value={manualFood} onChange={(e) => setManualFood(e.target.value)} className="h-12 rounded-xl bg-background border-border text-base w-full" />
                <Button type="submit" disabled={!manualFood || isSearching} className="w-full h-12 rounded-xl bg-foreground text-background font-medium hover:opacity-90 text-sm sm:text-base">
                  {isSearching ? <Loader2 className="animate-spin h-5 w-5 mx-auto" /> : "Analyze with AI"}
                </Button>
              </form>
            </div>
          </motion.div>
        )}

        {selectedImage && !results && (
          <motion.div key="preview" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="glass-panel p-4 sm:p-6">
             <div className="flex flex-col md:flex-row gap-6 sm:gap-8">
              <div className="w-full md:w-1/2 rounded-2xl overflow-hidden bg-muted h-[250px] sm:h-[300px] border border-border">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={selectedImage} className="w-full h-full object-cover" alt="Preview"/>
              </div>
              <div className="w-full md:w-1/2 flex flex-col justify-center space-y-4 sm:space-y-6">
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold mb-2">Ready to Scan</h3>
                  <p className="text-muted-foreground text-sm sm:text-base">Our model will detect ingredients and sizing.</p>
                </div>
                <Button onClick={analyzeImage} disabled={isAnalyzing || !imageBase64} className="h-12 w-full sm:w-auto rounded-xl bg-primary text-primary-foreground font-medium text-base sm:text-lg px-8">
                  {isAnalyzing ? <><Loader2 className="animate-spin mr-2 h-5 w-5" /> Processing...</> : "Run Inference"}
                </Button>
                <Button variant="ghost" onClick={resetAnalysis} className="self-center sm:self-start w-full sm:w-auto text-muted-foreground">Cancel</Button>
              </div>
            </div>
          </motion.div>
        )}

        {/* Improved Review & Commit Panel */}
        {results && (
          <motion.div key="results" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
            
            <div className="flex flex-col sm:flex-row justify-between items-center bg-card border border-border p-4 rounded-2xl gap-4">
              <div className="flex flex-col text-center sm:text-left w-full sm:w-auto">
                <h2 className="text-xl sm:text-2xl font-bold leading-none">Review Your Meal</h2>
                <span className="text-muted-foreground text-xs sm:text-sm mt-1">If this looks accurate, add it to your daily log.</span>
              </div>
              <div className="flex w-full sm:w-auto gap-3">
                <Button onClick={resetAnalysis} variant="outline" className="flex-1 sm:flex-none border-border h-12 rounded-xl text-muted-foreground hover:text-foreground">
                   <XCircle className="w-5 h-5 sm:mr-2" /> <span className="hidden sm:inline">Discard Meal</span>
                </Button>
                <Button onClick={commitMealToDailyLog} className="flex-1 sm:flex-none bg-primary text-primary-foreground h-12 rounded-xl font-bold shadow-md hover:bg-primary/90">
                   <PlusCircle className="w-5 h-5 mr-2" /> Add {results.totalCalories} kcal
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              <Card className="glass flex flex-col col-span-1 md:col-span-2">
                <CardContent className="p-4 sm:p-6">
                  <h3 className="font-semibold mb-4 flex items-center gap-2"><Target className="w-5 h-5 text-primary" /> Breakdown</h3>
                  <ul className="space-y-3">
                    {results.items?.map((item: any, idx: number) => (
                      <li key={idx} className="flex justify-between items-center p-3 rounded-xl bg-muted/50 border border-border">
                        <span className="font-medium capitalize flex flex-col">
                          {item.name}
                          <span className="text-muted-foreground text-[10px] sm:text-xs font-normal mt-0.5">{item.portion}</span>
                        </span>
                        <span className="text-primary font-bold text-base sm:text-lg">{item.calories} <span className="text-xs sm:text-sm font-normal text-muted-foreground">kcal</span></span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 pt-6 border-t border-border flex justify-between items-center">
                    <span className="font-medium text-sm sm:text-base">TOTAL DETECTED</span>
                    <span className="text-3xl sm:text-4xl font-extrabold">{results.totalCalories}</span>
                  </div>
                </CardContent>
              </Card>

              <Card className="glass flex flex-col col-span-1">
                 <CardContent className="p-4 sm:p-6">
                    <h3 className="font-semibold mb-4 sm:mb-6">Macros</h3>
                    <div className="space-y-4 sm:space-y-6">
                      <div>
                        <div className="flex justify-between text-xs sm:text-sm mb-1 sm:mb-2 text-muted-foreground"><span>Protein</span><span className="font-medium text-foreground">{results.macros?.protein || 0}g</span></div>
                        <div className="w-full bg-muted rounded-full h-2"><div className="bg-blue-500 h-2 rounded-full" style={{ width: `${Math.min(100, ((results.macros?.protein || 0) / 50) * 100)}%` }}></div></div>
                      </div>
                      <div>
                        <div className="flex justify-between text-xs sm:text-sm mb-1 sm:mb-2 text-muted-foreground"><span>Carbs</span><span className="font-medium text-foreground">{results.macros?.carbs || 0}g</span></div>
                        <div className="w-full bg-muted rounded-full h-2"><div className="bg-yellow-500 h-2 rounded-full" style={{ width: `${Math.min(100, ((results.macros?.carbs || 0) / 300) * 100)}%` }}></div></div>
                      </div>
                      <div>
                        <div className="flex justify-between text-xs sm:text-sm mb-1 sm:mb-2 text-muted-foreground"><span>Fats</span><span className="font-medium text-foreground">{results.macros?.fats || 0}g</span></div>
                        <div className="w-full bg-muted rounded-full h-2"><div className="bg-red-500 h-2 rounded-full" style={{ width: `${Math.min(100, ((results.macros?.fats || 0) / 100) * 100)}%` }}></div></div>
                      </div>
                    </div>
                </CardContent>
              </Card>

              <div className="col-span-1 md:col-span-3 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                 <Card className="glass p-4 sm:p-6 rounded-2xl">
                    <h4 className="font-semibold mb-3 sm:mb-4 flex items-center gap-2"><Zap className="text-yellow-500 w-4 h-4 sm:w-5 sm:h-5"/> Key Minerals</h4>
                    <div className="flex flex-wrap gap-2">
                       {results.vitamins && results.vitamins.length > 0 ? results.vitamins.map((vit: string, i: number) => (
                        <span key={i} className="px-2 py-1 sm:px-3 sm:py-1 bg-yellow-500/10 text-yellow-600 rounded-full text-xs sm:text-sm font-medium border border-yellow-500/20">{vit}</span>
                      )) : <span className="text-muted-foreground text-xs sm:text-sm">None explicitly found.</span>}
                    </div>
                 </Card>

                 <Card className="p-4 sm:p-6 rounded-2xl border-primary/30 bg-primary/5 text-primary-foreground relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-4 opacity-10 text-primary"><Sparkles className="w-16 h-16 sm:w-20 sm:h-20" /></div>
                    <h4 className="font-semibold mb-3 sm:mb-4 flex items-center gap-2 text-primary"><Sparkles className="w-4 h-4 sm:w-5 sm:h-5"/> Personalized AI Coach</h4>
                    <ul className="space-y-2 sm:space-y-3 relative z-10 text-xs sm:text-sm opacity-90 text-foreground">
                      {results.suggestions?.map((sug: string, i: number) => (
                         <li key={i} className="flex gap-2 sm:gap-3 items-start leading-snug"><span className="w-1.5 h-1.5 rounded-full bg-primary mt-1 flex-shrink-0"></span>{sug}</li>
                      ))}
                    </ul>
                 </Card>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
