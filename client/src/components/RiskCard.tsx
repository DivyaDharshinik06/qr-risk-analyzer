import { motion } from "framer-motion";
import { AlertTriangle, CheckCircle, ShieldAlert, ShieldCheck } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

interface RiskCardProps {
  score: number; // 0-100
  level: "Low" | "Medium" | "High" | "Critical";
  confidence: number;
}

export function RiskCard({ score, level, confidence }: RiskCardProps) {
  const getRiskColor = (s: number) => {
    if (s < 30) return "text-green-500";
    if (s < 60) return "text-yellow-500";
    if (s < 85) return "text-orange-500";
    return "text-red-500";
  };
  
  const getBgColor = (s: number) => {
    if (s < 30) return "bg-green-500";
    if (s < 60) return "bg-yellow-500";
    if (s < 85) return "bg-orange-500";
    return "bg-red-500";
  };

  const Icon = score < 50 ? ShieldCheck : ShieldAlert;

  return (
    <Card className="glass-card overflow-hidden">
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
          Risk Assessment
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex items-end justify-between mb-4">
          <div>
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className={cn("text-4xl font-bold font-mono flex items-center gap-2", getRiskColor(score))}
            >
              <Icon className="w-8 h-8" />
              {score}/100
            </motion.div>
            <p className="text-sm text-muted-foreground mt-1">
              Risk Level: <span className={cn("font-bold", getRiskColor(score))}>{level}</span>
            </p>
          </div>
          <div className="text-right">
             <div className="text-2xl font-bold">{confidence}%</div>
             <div className="text-xs text-muted-foreground">AI Confidence</div>
          </div>
        </div>
        
        <div className="space-y-1">
          <div className="flex justify-between text-xs text-muted-foreground">
             <span>Safe</span>
             <span>Critical</span>
          </div>
          <Progress value={score} className="h-3" indicatorClassName={getBgColor(score)} />
        </div>
      </CardContent>
    </Card>
  );
}
