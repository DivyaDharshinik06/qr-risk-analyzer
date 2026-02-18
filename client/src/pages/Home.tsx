import { useState } from "react";
import { useAnalyzeUrl } from "@/hooks/use-scans";
import { Sidebar } from "@/components/Sidebar";
import { RiskCard } from "@/components/RiskCard";
import { ResultDetails } from "@/components/ResultDetails";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Loader2, Search, QrCode, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";

export default function Home() {
  const [url, setUrl] = useState("");
  const [score, setScore] = useState([0]);
  const analyze = useAnalyzeUrl();

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url) return;
    analyze.mutate({ url, preliminaryScore: score[0] });
  };

  const result = analyze.data;
  // Parse result JSON safely if it exists
  const parsedResult = result?.result ? (typeof result.result === 'string' ? JSON.parse(result.result) : result.result) : null;

  return (
    <div className="min-h-screen bg-background flex">
      <Sidebar />
      
      <main className="flex-1 p-4 md:p-8 overflow-y-auto">
        <div className="max-w-4xl mx-auto space-y-8">
          
          {/* Header */}
          <div className="space-y-2">
            <h1 className="text-3xl font-bold tracking-tight text-white glow-text">
              Threat Analysis Engine
            </h1>
            <p className="text-muted-foreground text-lg">
              Analyze suspicious URLs and QR codes with advanced AI heuristics.
            </p>
          </div>

          {/* Analysis Form */}
          <Card className="glass-card border-primary/10">
            <CardContent className="pt-6">
              <form onSubmit={handleAnalyze} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="url" className="text-base font-medium">Target URL</Label>
                  <div className="relative">
                    <Search className="absolute left-3 top-3.5 h-5 w-5 text-muted-foreground" />
                    <Input
                      id="url"
                      placeholder="https://example.com/suspicious-path"
                      className="pl-10 h-12 text-lg font-mono bg-background/50 border-white/10 focus:border-primary/50 transition-colors"
                      value={url}
                      onChange={(e) => setUrl(e.target.value)}
                    />
                  </div>
                </div>

                <div className="space-y-4">
                   <div className="flex justify-between items-center">
                     <Label className="text-sm font-medium">Preliminary Rule Score (Optional)</Label>
                     <span className="font-mono text-sm text-muted-foreground">{score[0]}%</span>
                   </div>
                   <Slider 
                     value={score} 
                     onValueChange={setScore} 
                     max={100} 
                     step={1}
                     className="py-4"
                   />
                   <p className="text-xs text-muted-foreground">
                     Manually adjust base risk probability based on external firewall rules.
                   </p>
                </div>

                <Button 
                  type="submit" 
                  disabled={analyze.isPending}
                  className="w-full h-12 text-lg font-semibold bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all"
                >
                  {analyze.isPending ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      Analyzing Vectors...
                    </>
                  ) : (
                    <>
                      <QrCode className="mr-2 h-5 w-5" />
                      Run Deep Scan
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Results Area */}
          <AnimatePresence mode="wait">
            {parsedResult && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
                className="space-y-6"
              >
                <div className="flex items-center gap-2 text-sm text-muted-foreground uppercase tracking-wider font-semibold">
                  <ArrowRight className="w-4 h-4 text-primary" />
                  Analysis Results
                </div>

                <RiskCard 
                  score={result.riskScore} 
                  level={parsedResult["3. Risk severity"] || "Unknown"} 
                  confidence={parseInt(parsedResult["2. Confidence level"]?.replace('%', '') || "0")} 
                />

                <ResultDetails result={{
                  domainEntropy: parsedResult["Domain entropy analysis"] || "N/A",
                  brandLegitimacy: parsedResult["Brand legitimacy evaluation"] || "N/A",
                  urlStructure: parsedResult["URL structure anomaly detection"] || "N/A",
                  paymentRisk: parsedResult["Payment redirection risk estimation"] || "N/A",
                  attackScenario: parsedResult["4. Attack scenario simulation"] || "None detected",
                  defensiveAction: parsedResult["5. Defensive action"] || "Monitor traffic",
                }} />
              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </main>
    </div>
  );
}
