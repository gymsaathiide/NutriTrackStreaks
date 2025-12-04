import { Layout } from "@/components/layout";
import { Card } from "@/components/ui/card";
import { USER, MEALS, HABITS } from "@/lib/mockData";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Circle, Plus } from "lucide-react";
import { Link } from "wouter";

export default function Home() {
  const nextMeal = MEALS.find((m) => !m.isCompleted);

  return (
    <Layout>
      <div className="space-y-8 pb-8">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-serif font-bold text-foreground">
              Good Morning, {USER.name}
            </h1>
            <p className="text-muted-foreground mt-1">
              You're on a 12-day streak! Keep it up. 🔥
            </p>
          </div>
          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center overflow-hidden border-2 border-primary">
             <span className="text-primary font-bold text-lg">A</span>
          </div>
        </div>

        {/* Macro Ring Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Card className="p-6 bg-card shadow-lg border-none rounded-3xl relative overflow-hidden">
             <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -mr-16 -mt-16" />
             
             <div className="flex justify-between items-end mb-6 relative z-10">
               <div>
                 <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Calories</p>
                 <div className="flex items-baseline gap-2">
                   <span className="text-4xl font-bold text-foreground">{USER.currentCalories}</span>
                   <span className="text-muted-foreground">/ {USER.dailyGoal} kcal</span>
                 </div>
               </div>
             </div>

             <div className="grid grid-cols-3 gap-4 relative z-10">
               {Object.entries(USER.macros).map(([key, data]) => (
                 <div key={key} className="space-y-2">
                   <div className="flex justify-between text-xs font-medium">
                     <span className="capitalize text-muted-foreground">{key}</span>
                     <span>{data.current}/{data.target}{data.unit}</span>
                   </div>
                   <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                     <div 
                       className="h-full rounded-full transition-all duration-1000 ease-out"
                       style={{ 
                         width: `${(data.current / data.target) * 100}%`,
                         backgroundColor: data.color
                       }} 
                     />
                   </div>
                 </div>
               ))}
             </div>
          </Card>
        </motion.div>

        {/* Next Meal */}
        {nextMeal && (
          <section>
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold font-serif">Up Next</h2>
              <Link href="/meals" className="text-primary text-sm font-medium flex items-center gap-1 hover:underline">
                View full plan <ArrowRight size={16} />
              </Link>
            </div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 }}
            >
              <Card className="p-0 overflow-hidden border-none shadow-md rounded-3xl bg-card group cursor-pointer hover:shadow-xl transition-all duration-300">
                <div className="relative h-48 w-full overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10" />
                  <img 
                    src={nextMeal.image} 
                    alt={nextMeal.name}
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute bottom-4 left-4 z-20 text-white">
                    <span className="px-2 py-1 bg-white/20 backdrop-blur-md rounded-lg text-xs font-medium border border-white/10 mb-2 inline-block">
                      {nextMeal.type} • {nextMeal.time}
                    </span>
                    <h3 className="text-2xl font-serif font-bold">{nextMeal.name}</h3>
                  </div>
                </div>
                <div className="p-4 flex justify-between items-center">
                  <div className="flex gap-4 text-sm text-muted-foreground">
                    <span>🔥 {nextMeal.calories} kcal</span>
                    <span>🥩 {nextMeal.macros.p}g Pro</span>
                  </div>
                  <button className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                    <CheckCircle2 size={20} />
                  </button>
                </div>
              </Card>
            </motion.div>
          </section>
        )}

        {/* Habit Tracker */}
        <section>
          <h2 className="text-xl font-bold font-serif mb-4">Daily Habits</h2>
          <div className="grid grid-cols-2 gap-4">
            {HABITS.map((habit, index) => (
              <motion.div
                key={habit.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + (index * 0.1) }}
              >
                <div className="p-4 rounded-2xl bg-card border border-border flex items-center gap-4 hover:border-primary/50 transition-colors cursor-pointer group">
                  <div className={`w-10 h-10 rounded-full ${habit.bg} ${habit.color} flex items-center justify-center`}>
                    <habit.icon size={20} />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium text-sm">{habit.label}</h4>
                    <p className="text-xs text-muted-foreground">{habit.current} / {habit.target}</p>
                  </div>
                  {habit.current === habit.target ? (
                    <CheckCircle2 size={18} className="text-primary" />
                  ) : (
                    <Circle size={18} className="text-muted-foreground/30 group-hover:text-primary/50" />
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </Layout>
  );
}
