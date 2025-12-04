import { Layout } from "@/components/layout";
import { Card } from "@/components/ui/card";
import { MEALS } from "@/lib/mockData";
import { motion } from "framer-motion";
import { Plus, Calendar, ChevronRight, Clock, Flame } from "lucide-react";

export default function Meals() {
  return (
    <Layout>
      <div className="space-y-6 pb-8">
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-serif font-bold">Meal Plan</h1>
          <button className="p-2 bg-card border border-border rounded-full hover:bg-muted transition-colors">
            <Calendar size={20} />
          </button>
        </div>

        {/* Date Strip Mock */}
        <div className="flex justify-between items-center bg-card p-2 rounded-2xl border border-border overflow-x-auto no-scrollbar">
          {["M", "T", "W", "T", "F", "S", "S"].map((day, i) => (
            <div 
              key={i} 
              className={`flex flex-col items-center justify-center w-10 h-14 rounded-xl text-xs font-medium cursor-pointer transition-all ${
                i === 2 
                  ? "bg-primary text-white shadow-md" 
                  : "text-muted-foreground hover:bg-muted"
              }`}
            >
              <span>{day}</span>
              <span className={i === 2 ? "font-bold text-sm" : ""}>{12 + i}</span>
            </div>
          ))}
        </div>

        <div className="space-y-4">
          {MEALS.map((meal, index) => (
            <motion.div
              key={meal.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="group overflow-hidden border-none shadow-sm hover:shadow-md transition-all duration-300 rounded-2xl bg-card">
                <div className="flex h-28">
                  <div className="w-28 h-full relative shrink-0">
                    <img 
                      src={meal.image} 
                      alt={meal.name}
                      className="w-full h-full object-cover"
                    />
                    {meal.isCompleted && (
                      <div className="absolute inset-0 bg-black/40 flex items-center justify-center backdrop-blur-[1px]">
                        <div className="bg-white/20 p-1 rounded-full backdrop-blur-md">
                           <div className="w-4 h-4 bg-success rounded-full" />
                        </div>
                      </div>
                    )}
                  </div>
                  
                  <div className="flex-1 p-4 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">{meal.type}</span>
                        <span className="text-[10px] flex items-center gap-1 text-muted-foreground">
                          <Clock size={10} /> {meal.time}
                        </span>
                      </div>
                      <h3 className="font-serif font-bold text-lg leading-tight mt-1 line-clamp-1">{meal.name}</h3>
                    </div>
                    
                    <div className="flex justify-between items-end">
                      <div className="flex gap-3 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Flame size={12} className="text-accent" /> {meal.calories}
                        </span>
                        <span className="px-1.5 py-0.5 bg-muted rounded-md text-[10px]">
                          {meal.macros.p}g Pro
                        </span>
                      </div>
                      <button className="w-8 h-8 rounded-full border border-border flex items-center justify-center text-muted-foreground group-hover:bg-primary group-hover:text-white group-hover:border-primary transition-all">
                        <ChevronRight size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        <button className="w-full py-4 border-2 border-dashed border-border rounded-2xl text-muted-foreground flex items-center justify-center gap-2 hover:bg-muted/50 hover:border-primary/50 hover:text-primary transition-all group">
          <div className="w-8 h-8 rounded-full bg-muted group-hover:bg-primary/10 flex items-center justify-center transition-colors">
            <Plus size={18} />
          </div>
          <span className="font-medium">Add Meal/Snack</span>
        </button>
      </div>
    </Layout>
  );
}
