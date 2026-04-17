"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowLeft, CheckCircle2, ChevronRight, Scale, Activity as ActivityIcon, Target } from "lucide-react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function OnboardingPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    weight: "",
    weightUnit: "kg",
    activityLevel: "",
    goal: "",
  });

  const [isLoading, setIsLoading] = useState(false);

  const calculateCalories = () => {
    // Basic mock calculation based on input
    const weight = parseFloat(formData.weight) || 70;
    const base = formData.weightUnit === "kg" ? weight * 24 : (weight / 2.2) * 24;
    let multiplier = 1.2; // Sedentary

    if (formData.activityLevel === "moderate") multiplier = 1.55;
    if (formData.activityLevel === "active") multiplier = 1.725;

    let total = base * multiplier;
    if (formData.goal === "lose") total -= 500;
    if (formData.goal === "gain") total += 500;

    return Math.round(total);
  };

  const handleComplete = () => {
    setIsLoading(true);
    // Here we would typically save to the database. For now, we mock it.
    const target = calculateCalories();
    setTimeout(() => {
      // We could store it in localStorage for the mock experience
      if (typeof window !== "undefined") {
        localStorage.setItem("user_calorie_target", target.toString());
      }
      router.push("/dashboard");
    }, 1500);
  };

  const steps = [
    {
      id: 1,
      title: "What is your current weight?",
      subtitle: "This helps us calculate your basal metabolic rate (BMR).",
      icon: Scale,
      content: (
        <div className="flex gap-4 items-center justify-center mt-8">
          <Input 
            type="number"
            placeholder="e.g. 70"
            value={formData.weight}
            onChange={(e) => setFormData({ ...formData, weight: e.target.value })}
            className="text-2xl text-center h-16 w-32 rounded-2xl bg-white/5 border-white/10 text-white"
          />
          <div className="flex bg-white/5 rounded-2xl p-1 border border-white/10">
            <button 
              onClick={() => setFormData({ ...formData, weightUnit: "kg" })}
              className={`px-4 py-3 rounded-xl font-medium transition-colors ${formData.weightUnit === "kg" ? "bg-primary text-white" : "text-white/50 hover:text-white"}`}
            >
              kg
            </button>
            <button 
              onClick={() => setFormData({ ...formData, weightUnit: "lbs" })}
              className={`px-4 py-3 rounded-xl font-medium transition-colors ${formData.weightUnit === "lbs" ? "bg-primary text-white" : "text-white/50 hover:text-white"}`}
            >
              lbs
            </button>
          </div>
        </div>
      )
    },
    {
      id: 2,
      title: "How active are you?",
      subtitle: "Your daily movement dictates your calorie expenditure.",
      icon: ActivityIcon,
      content: (
        <div className="flex flex-col gap-4 mt-8 w-full max-w-sm mx-auto">
          {["sedentary", "moderate", "active"].map((level) => (
            <button
              key={level}
              onClick={() => setFormData({ ...formData, activityLevel: level })}
              className={`p-4 rounded-2xl border text-left flex justify-between items-center transition-all ${
                formData.activityLevel === level 
                  ? "bg-primary/20 border-primary text-white" 
                  : "bg-white/5 border-white/10 text-white/70 hover:bg-white/10 hover:border-white/20"
              }`}
            >
              <div>
                <p className="font-medium capitalize">{level}</p>
                <p className="text-xs opacity-70 mt-1">
                  {level === "sedentary" && "Little to no exercise"}
                  {level === "moderate" && "3-4 days of exercise per week"}
                  {level === "active" && "Intense exercise 5+ days a week"}
                </p>
              </div>
              {formData.activityLevel === level && <CheckCircle2 className="text-primary w-5 h-5" />}
            </button>
          ))}
        </div>
      )
    },
    {
      id: 3,
      title: "What is your primary goal?",
      subtitle: "We'll adjust your macro recommendations based on this.",
      icon: Target,
      content: (
        <div className="flex flex-col gap-4 mt-8 w-full max-w-sm mx-auto">
          {[
            { id: "lose", label: "Lose Weight", desc: "Caloric deficit for fat loss" },
            { id: "maintain", label: "Maintain Weight", desc: "Stay at your current weight" },
            { id: "gain", label: "Build Muscle", desc: "Caloric surplus for growth" }
          ].map((goal) => (
            <button
              key={goal.id}
              onClick={() => setFormData({ ...formData, goal: goal.id })}
              className={`p-4 rounded-2xl border text-left flex justify-between items-center transition-all ${
                formData.goal === goal.id 
                  ? "bg-primary/20 border-primary text-white" 
                  : "bg-white/5 border-white/10 text-white/70 hover:bg-white/10 hover:border-white/20"
              }`}
            >
              <div>
                <p className="font-medium">{goal.label}</p>
                <p className="text-xs opacity-70 mt-1">{goal.desc}</p>
              </div>
              {formData.goal === goal.id && <CheckCircle2 className="text-primary w-5 h-5" />}
            </button>
          ))}
        </div>
      )
    }
  ];

  const currentStep = steps[step - 1];

  const isStepValid = () => {
    if (step === 1) return formData.weight.length > 0;
    if (step === 2) return formData.activityLevel !== "";
    if (step === 3) return formData.goal !== "";
    return false;
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center overflow-hidden p-4 bg-neutral-950">
      <div className="absolute top-[-20%] left-[-10%] w-[40rem] h-[40rem] bg-indigo-500/10 rounded-full mix-blend-screen filter blur-[100px] pointer-events-none"></div>

      <div className="w-full max-w-2xl relative z-10 hidden sm:block mb-8 absolute top-8 left-1/2 -translate-x-1/2">
         {/* Progress Bar */}
         <div className="flex gap-2 w-full max-w-xs mx-auto">
            {[1, 2, 3].map((i) => (
              <div key={i} className={`h-1.5 flex-1 rounded-full ${i <= step ? 'bg-primary' : 'bg-white/10'}`} />
            ))}
         </div>
      </div>

      <div className="w-full max-w-xl">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="glass-panel p-8 sm:p-12 rounded-[2.5rem] border border-white/10 text-center relative"
          >
            {step > 1 && (
              <button 
                onClick={() => setStep(step - 1)}
                className="absolute top-8 left-8 text-white/50 hover:text-white transition-colors"
              >
                <ArrowLeft className="w-6 h-6" />
              </button>
            )}

            <div className="w-16 h-16 bg-primary/20 rounded-2xl flex items-center justify-center text-primary mx-auto mb-6">
              <currentStep.icon size={32} />
            </div>

            <h2 className="text-3xl font-bold text-white mb-2">{currentStep.title}</h2>
            <p className="text-white/60">{currentStep.subtitle}</p>

            {currentStep.content}

            <div className="mt-12">
              {step < 3 ? (
                <Button 
                  onClick={() => setStep(step + 1)}
                  disabled={!isStepValid()}
                  className="w-full h-14 rounded-xl bg-primary hover:bg-primary/90 text-white font-medium text-lg shadow-[0_0_30px_-5px_rgba(139,92,246,0.5)] flex items-center justify-center gap-2 group transition-all"
                >
                  Continue <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              ) : (
                <Button 
                  onClick={handleComplete}
                  disabled={!isStepValid() || isLoading}
                  className="w-full h-14 rounded-xl bg-primary hover:bg-primary/90 text-white font-medium text-lg shadow-[0_0_30px_-5px_rgba(139,92,246,0.5)] flex items-center justify-center gap-2 transition-all"
                >
                  {isLoading ? "Calculating your personalized plan..." : "Complete Setup"}
                </Button>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
