export const NUTRITION_DB: Record<string, { calories: number; protein: number; carbs: number; fats: number; vitamins: string[]; suggestions: string[] }> = {
  "chicken breast": {
    calories: 165,
    protein: 31,
    carbs: 0,
    fats: 3.6,
    vitamins: ["B6", "Niacin", "Selenium"],
    suggestions: ["Pair with steamed broccoli for extra fiber.", "Add a side of brown rice for complex carbs."]
  },
  "salmon": {
    calories: 206,
    protein: 22,
    carbs: 0,
    fats: 13,
    vitamins: ["B12", "D", "Omega-3"],
    suggestions: ["Great source of healthy fats! Consider pairing with asparagus.", "Add quinoa for a complete macro profile."]
  },
  "sweet potato": {
    calories: 86,
    protein: 1.6,
    carbs: 20.1,
    fats: 0.1,
    vitamins: ["A", "C", "Potassium"],
    suggestions: ["High in Vitamin A! Add some walnuts for a healthy fat source."]
  },
  "apple": {
    calories: 52,
    protein: 0.3,
    carbs: 14,
    fats: 0.2,
    vitamins: ["C", "Fiber"],
    suggestions: ["Great snack! Eat with 1 tbsp of peanut butter for prolonged energy."]
  },
  "oatmeal": {
    calories: 389,
    protein: 16.9,
    carbs: 66.3,
    fats: 6.9,
    vitamins: ["Iron", "Magnesium", "Zinc"],
    suggestions: ["Add a scoop of whey protein if your goal is muscle gain.", "Top with blueberries for antioxidants."]
  },
  "eggs": {
    calories: 155,
    protein: 13,
    carbs: 1.1,
    fats: 11,
    vitamins: ["B2", "B12", "D"],
    suggestions: ["Consider egg whites if you are strictly cutting fats.", "Add spinach for an iron boost!"]
  }
};

export function searchFood(query: string) {
  const lowerQuery = query.toLowerCase();
  for (const [foodName, data] of Object.entries(NUTRITION_DB)) {
    if (foodName.includes(lowerQuery) || lowerQuery.includes(foodName)) {
      return { name: foodName, ...data };
    }
  }
  return null;
}
