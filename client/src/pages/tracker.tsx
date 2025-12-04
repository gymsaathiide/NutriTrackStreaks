import { Layout } from "@/components/layout";
import { Card } from "@/components/ui/card";
import { motion } from "framer-motion";
import { TrendingUp, TrendingDown, Calendar, Download } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from 'recharts';

const WEEKLY_DATA = [
  { day: 'M', cal: 1800, pro: 120 },
  { day: 'T', cal: 2100, pro: 145 },
  { day: 'W', cal: 1950, pro: 130 },
  { day: 'T', cal: 2300, pro: 160 },
  { day: 'F', cal: 2000, pro: 125 },
  { day: 'S', cal: 2400, pro: 110 },
  { day: 'S', cal: 1900, pro: 135 },
];

const WEIGHT_DATA = [
  { date: 'Week 1', weight: 78 },
  { date: 'Week 2', weight: 77.5 },
  { date: 'Week 3', weight: 76.8 },
  { date: 'Week 4', weight: 76.2 },
];

export default function Tracker() {
  return (
    <Layout>
      <div className="space-y-8 pb-8">
        <div className="flex justify-between items-end">
          <div>
            <h1 className="text-3xl font-serif font-bold">Progress</h1>
            <p className="text-muted-foreground">Last 7 Days Analysis</p>
          </div>
          <button className="p-2 hover:bg-muted rounded-full transition-colors">
            <Download size={20} className="text-muted-foreground" />
          </button>
        </div>

        {/* Weight Card */}
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
        >
          <Card className="p-6 bg-card border-none shadow-sm rounded-3xl">
            <div className="flex justify-between items-start mb-6">
              <div>
                <p className="text-sm text-muted-foreground font-medium">Current Weight</p>
                <h2 className="text-4xl font-bold font-serif mt-1">76.2 <span className="text-lg text-muted-foreground font-sans font-normal">kg</span></h2>
              </div>
              <div className="px-3 py-1 bg-success/10 text-success rounded-full text-xs font-bold flex items-center gap-1">
                <TrendingDown size={14} /> 1.8kg
              </div>
            </div>
            
            <div className="h-48 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={WEIGHT_DATA}>
                  <defs>
                    <linearGradient id="colorWeight" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid vertical={false} stroke="hsl(var(--border))" strokeDasharray="3 3" />
                  <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{fontSize: 10, fill: 'hsl(var(--muted-foreground))'}} dy={10} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                    cursor={{ stroke: 'hsl(var(--muted-foreground))', strokeWidth: 1, strokeDasharray: '3 3' }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="weight" 
                    stroke="hsl(var(--primary))" 
                    strokeWidth={3}
                    fillOpacity={1} 
                    fill="url(#colorWeight)" 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </motion.div>

        {/* Calorie Weekly Chart */}
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ delay: 0.1 }}
        >
          <Card className="p-6 bg-card border-none shadow-sm rounded-3xl">
            <div className="mb-6">
              <h3 className="text-lg font-bold font-serif">Weekly Calories</h3>
              <p className="text-xs text-muted-foreground">Avg. 2,071 kcal / day</p>
            </div>

            <div className="h-48 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={WEEKLY_DATA} barSize={20}>
                   <CartesianGrid vertical={false} stroke="hsl(var(--border))" strokeDasharray="3 3" />
                   <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: 'hsl(var(--muted-foreground))'}} dy={10} />
                   <Tooltip 
                      cursor={{fill: 'hsl(var(--muted))', opacity: 0.2}}
                      contentStyle={{ borderRadius: '8px', border: 'none' }}
                   />
                   <Bar dataKey="cal" radius={[4, 4, 4, 4]}>
                      {WEEKLY_DATA.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.cal > 2200 ? 'hsl(var(--accent))' : 'hsl(var(--primary))'} />
                      ))}
                   </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </motion.div>
      </div>
    </Layout>
  );
}
