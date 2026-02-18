import { useState } from "react";
import { useAnalyzeUrl } from "@/hooks/use-scans";
import { Sidebar } from "@/components/Sidebar";
import { RiskCard } from "@/components/RiskCard";
import { ResultDetails } from "@/components/ResultDetails";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Loader2, Search, QrCode, ArrowRight, CreditCard } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";

export default function Home() {
  const [url, setUrl] = useState("");
  const [qrData, setQrData] = useState("");
  const [upiId, setUpiId] = useState("");
  const [merchantName, setMerchantName] = useState("");
  const [score, setScore] = useState([0]);
  const analyze = useAnalyzeUrl();

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    analyze.mutate({ 
      url: url || undefined, 
      qrData: qrData || undefined,
      upiId: upiId || undefined,
      merchantName: merchantName || undefined,
      preliminaryScore: score[0] 
    });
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
              Analyze suspicious URLs, QR codes, and payment identifiers with advanced AI heuristics.
            </p>
          </div>

          {/* Analysis Form */}
          <Card className="glass-card border-primary/10">
            <CardContent className="pt-6">
              <form onSubmit={handleAnalyze} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="url" className="text-sm font-medium">Target URL</Label>
                    <div className="relative">
                      <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="url"
                        placeholder="https://example.com/..."
                        className="pl-9 bg-background/50 border-white/10"
                        value={url}
                        onChange={(e) => setUrl(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="qrData" className="text-sm font-medium">QR Payload / Raw Text</Label>
                    <div className="relative">
                      <QrCode className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="qrData"
                        placeholder="Raw QR content..."
                        className="pl-9 bg-background/50 border-white/10"
                        value={qrData}
                        onChange={(e) => setQrData(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="upiId" className="text-sm font-medium">UPI ID / Payment ID</Label>
                    <div className="relative">
                      <CreditCard className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="upiId"
                        placeholder="merchant@upi"
                        className="pl-9 bg-background/50 border-white/10"
                        value={upiId}
                        onChange={(e) => setUpiId(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="merchantName" className="text-sm font-medium">Displayed Merchant Name</Label>
                    <div className="relative">
                      <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="merchantName"
                        placeholder="e.g. Amazon, Starbucks"
                        className="pl-9 bg-background/50 border-white/10"
                        value={merchantName}
                        onChange={(e) => setMerchantName(e.target.value)}
                      />
                    </div>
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
                </div>

                <Button 
                  type="submit" 
                  disabled={analyze.isPending}
                  className="w-full h-12 text-lg font-semibold bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/20"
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
                  score={result?.riskScore ?? 0} 
                  level={parsedResult.riskSeverity || "Unknown"} 
                  confidence={parseInt(parsedResult.confidenceLevel?.replace('%', '') || "0")} 
                />

                <ResultDetails result={{
                  qrPayload: parsedResult.analysis?.qrPayload || "N/A",
                  domainEntropy: parsedResult.analysis?.domainEntropy || "N/A",
                  brandLegitimacy: parsedResult.analysis?.brandLegitimacy || "N/A",
                  urlStructure: parsedResult.analysis?.urlStructure || "N/A",
                  paymentRisk: parsedResult.analysis?.paymentRisk || "N/A",
                  merchantVerification: parsedResult.analysis?.merchantVerification || "N/A",
                  attackScenario: parsedResult.attackScenario || "None detected",
                  defensiveAction: parsedResult.defensiveAction || "Monitor traffic",
                }} />
              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </main>
    </div>
  );
}
