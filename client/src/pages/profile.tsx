import { Layout } from "@/components/layout";
import { Card } from "@/components/ui/card";
import { USER } from "@/lib/mockData";
import { Settings, Bell, Shield, CircleUser, LogOut, ChevronRight } from "lucide-react";

export default function Profile() {
  const menuItems = [
    { icon: Settings, label: "Preferences" },
    { icon: Bell, label: "Notifications" },
    { icon: Shield, label: "Privacy & Security" },
  ];

  return (
    <Layout>
      <div className="space-y-8 pb-8">
        <h1 className="text-3xl font-serif font-bold">Profile</h1>

        <div className="flex items-center gap-4 bg-card p-6 rounded-3xl border border-border shadow-sm">
           <div className="w-20 h-20 rounded-full bg-secondary flex items-center justify-center text-secondary-foreground text-2xl font-bold border-4 border-background shadow-lg">
             {USER.name[0]}
           </div>
           <div>
             <h2 className="text-xl font-bold">{USER.name}</h2>
             <p className="text-muted-foreground text-sm">Premium Member</p>
           </div>
        </div>

        <div className="space-y-2">
          <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider ml-2">Settings</h3>
          <Card className="rounded-2xl overflow-hidden border-none shadow-sm bg-card">
             {menuItems.map((item, index) => (
               <div 
                 key={index} 
                 className="flex items-center justify-between p-4 hover:bg-muted/50 cursor-pointer transition-colors border-b border-border last:border-none"
               >
                 <div className="flex items-center gap-3">
                   <div className="p-2 bg-muted rounded-lg text-foreground">
                     <item.icon size={20} />
                   </div>
                   <span className="font-medium">{item.label}</span>
                 </div>
                 <ChevronRight size={16} className="text-muted-foreground" />
               </div>
             ))}
          </Card>
        </div>

        <div className="space-y-2">
          <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider ml-2">Dietary Goals</h3>
          <div className="grid grid-cols-2 gap-4">
             <Card className="p-4 rounded-2xl bg-card border-none shadow-sm">
               <p className="text-xs text-muted-foreground">Daily Goal</p>
               <p className="text-2xl font-bold text-primary">{USER.dailyGoal}</p>
               <p className="text-xs text-muted-foreground">Calories</p>
             </Card>
             <Card className="p-4 rounded-2xl bg-card border-none shadow-sm">
               <p className="text-xs text-muted-foreground">Water</p>
               <p className="text-2xl font-bold text-sky-500">2.5L</p>
               <p className="text-xs text-muted-foreground">Target</p>
             </Card>
          </div>
        </div>

        <button className="w-full py-3 text-destructive font-medium hover:bg-destructive/5 rounded-xl transition-colors flex items-center justify-center gap-2">
          <LogOut size={18} /> Sign Out
        </button>
      </div>
    </Layout>
  );
}
