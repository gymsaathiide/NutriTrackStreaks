import { Layout } from "@/components/layout";
import { Scan, Camera, X, Zap, Info } from "lucide-react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card } from "@/components/ui/card";

export default function ScanPage() {
  const [scanning, setScanning] = useState(true);
  const [result, setResult] = useState<null | typeof MOCK_RESULT>(null);

  const MOCK_RESULT = {
    name: "Large Avocado",
    calories: 322,
    macros: { p: 4, c: 17, f: 29 },
    score: 92,
    insight: "Excellent source of healthy fats and fiber."
  };

  // Simulate scanning process
  useEffect(() => {
    if (scanning) {
      const timer = setTimeout(() => {
        setScanning(false);
        setResult(MOCK_RESULT);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [scanning]);

  const resetScan = () => {
    setResult(null);
    setScanning(true);
  };

  return (
    <Layout>
      <div className="h-[80vh] relative rounded-3xl overflow-hidden bg-black">
        {/* Camera Mock Background */}
        <div className="absolute inset-0 opacity-60">
          <img 
            src="https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?q=80&w=1000&auto=format&fit=crop" 
            className="w-full h-full object-cover"
            alt="Camera Feed"
          />
        </div>

        {/* Camera UI Overlays */}
        <div className="absolute inset-0 z-10 flex flex-col justify-between p-6">
          <div className="flex justify-between text-white">
             <button className="p-2 bg-black/20 backdrop-blur-md rounded-full"><X size={24} /></button>
             <button className="p-2 bg-black/20 backdrop-blur-md rounded-full"><Zap size={24} /></button>
          </div>

          <AnimatePresence>
            {scanning ? (
              <motion.div 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }} 
                exit={{ opacity: 0 }}
                className="absolute inset-0 flex items-center justify-center pointer-events-none"
              >
                <div className="w-64 h-64 border-2 border-white/50 rounded-3xl relative">
                  <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-primary -mt-1 -ml-1 rounded-tl-lg" />
                  <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-primary -mt-1 -mr-1 rounded-tr-lg" />
                  <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-primary -mb-1 -ml-1 rounded-bl-lg" />
                  <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-primary -mb-1 -mr-1 rounded-br-lg" />
                  
                  <motion.div 
                    animate={{ top: ["0%", "100%", "0%"] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                    className="absolute left-0 right-0 h-0.5 bg-primary shadow-[0_0_15px_rgba(var(--primary),0.8)]"
                  />
                </div>
                <p className="absolute mt-80 text-white font-medium tracking-wide bg-black/40 px-4 py-2 rounded-full backdrop-blur-md">
                  Scanning Item...
                </p>
              </motion.div>
            ) : (
              <motion.div
                initial={{ y: 100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="absolute bottom-0 left-0 right-0 p-4 bg-transparent"
              >
                 <Card className="bg-card/95 backdrop-blur-xl border-none shadow-2xl rounded-3xl p-6">
                   <div className="flex justify-between items-start mb-4">
                     <div>
                       <div className="flex items-center gap-2 mb-1">
                         <span className="px-2 py-1 bg-success/20 text-success text-[10px] font-bold rounded uppercase tracking-wider">Healthy Choice</span>
                         <span className="text-muted-foreground text-xs flex items-center gap-1"><Info size={12}/> {result?.score}/100</span>
                       </div>
                       <h2 className="text-2xl font-serif font-bold">{result?.name}</h2>
                     </div>
                     <div className="text-right">
                       <div className="text-3xl font-bold text-primary">{result?.calories}</div>
                       <div className="text-xs text-muted-foreground uppercase">kcal</div>
                     </div>
                   </div>

                   <div className="grid grid-cols-3 gap-2 mb-6">
                     <div className="bg-muted/50 p-2 rounded-xl text-center">
                       <div className="text-lg font-bold">{result?.macros.p}g</div>
                       <div className="text-[10px] text-muted-foreground uppercase">Protein</div>
                     </div>
                     <div className="bg-muted/50 p-2 rounded-xl text-center">
                       <div className="text-lg font-bold">{result?.macros.c}g</div>
                       <div className="text-[10px] text-muted-foreground uppercase">Carbs</div>
                     </div>
                     <div className="bg-muted/50 p-2 rounded-xl text-center">
                       <div className="text-lg font-bold">{result?.macros.f}g</div>
                       <div className="text-[10px] text-muted-foreground uppercase">Fat</div>
                     </div>
                   </div>

                   <p className="text-sm text-muted-foreground mb-6 italic">
                     "{result?.insight}"
                   </p>

                   <div className="flex gap-3">
                     <button onClick={resetScan} className="flex-1 py-3 rounded-xl border border-border font-medium hover:bg-muted transition-colors">
                       Scan Again
                     </button>
                     <button className="flex-[2] py-3 rounded-xl bg-primary text-white font-medium shadow-lg shadow-primary/25 hover:bg-primary/90 transition-colors">
                       Add to Log
                     </button>
                   </div>
                 </Card>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </Layout>
  );
}
