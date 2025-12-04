import { Activity, Flame, Droplets, Moon } from "lucide-react";
import healthyFoodSpread from "@assets/generated_images/healthy_food_spread_overhead_shot.png";
import avocadoToast from "@assets/generated_images/avocado_toast_meal.png";
import salmonBowl from "@assets/generated_images/salmon_bowl_meal.png";
import smoothieBowl from "@assets/generated_images/berry_smoothie_bowl.png";

export const USER = {
  name: "Alex",
  dailyGoal: 2200,
  currentCalories: 1450,
  macros: {
    protein: { current: 110, target: 160, unit: "g", color: "hsl(146 45% 45%)" }, // Primary Green
    carbs: { current: 180, target: 250, unit: "g", color: "hsl(25 90% 60%)" },   // Orange
    fats: { current: 45, target: 70, unit: "g", color: "hsl(45 90% 55%)" },      // Yellow
  },
  hydration: { current: 1250, target: 2500, unit: "ml" },
};

export const MEALS = [
  {
    id: 1,
    type: "Breakfast",
    name: "Avocado Power Toast",
    calories: 450,
    time: "8:00 AM",
    image: avocadoToast,
    macros: { p: 18, c: 35, f: 22 },
    tags: ["High Fiber", "Vegetarian"],
    isCompleted: true,
  },
  {
    id: 2,
    type: "Lunch",
    name: "Salmon Quinoa Bowl",
    calories: 650,
    time: "1:00 PM",
    image: salmonBowl,
    macros: { p: 42, c: 45, f: 28 },
    tags: ["High Protein", "Omega-3"],
    isCompleted: false,
  },
  {
    id: 3,
    type: "Snack",
    name: "Berry Antioxidant Smoothie",
    calories: 280,
    time: "4:30 PM",
    image: smoothieBowl,
    macros: { p: 12, c: 45, f: 6 },
    tags: ["Vitamin C", "Quick"],
    isCompleted: false,
  },
  {
    id: 4,
    type: "Dinner",
    name: "Grilled Chicken Salad",
    calories: 520,
    time: "7:30 PM",
    image: healthyFoodSpread,
    macros: { p: 55, c: 12, f: 20 },
    tags: ["Low Carb", "Lean"],
    isCompleted: false,
  },
];

export const HABITS = [
  { id: 1, icon: Droplets, label: "Hydration", target: "2.5L", current: "1.2L", streak: 5, color: "text-sky-500", bg: "bg-sky-100 dark:bg-sky-900/20" },
  { id: 2, icon: Activity, label: "Steps", target: "10k", current: "6.5k", streak: 12, color: "text-emerald-500", bg: "bg-emerald-100 dark:bg-emerald-900/20" },
  { id: 3, icon: Moon, label: "Sleep", target: "8h", current: "7h 20m", streak: 3, color: "text-indigo-500", bg: "bg-indigo-100 dark:bg-indigo-900/20" },
  { id: 4, icon: Flame, label: "Workout", target: "45m", current: "0m", streak: 0, color: "text-orange-500", bg: "bg-orange-100 dark:bg-orange-900/20" },
];
