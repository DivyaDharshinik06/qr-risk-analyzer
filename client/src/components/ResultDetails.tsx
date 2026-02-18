import { 
  CheckCircle2, 
  XCircle, 
  AlertOctagon, 
  Globe, 
  CreditCard, 
  Code,
  ExternalLink,
  QrCode
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";

interface AnalysisResult {
  qrPayload: string;
  domainEntropy: string;
  brandLegitimacy: string;
  urlStructure: string;
  paymentRisk: string;
  merchantVerification: string;
  attackScenario: string;
  defensiveAction: string;
}

export function ResultDetails({ result }: { result: AnalysisResult }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
      {/* Attack Scenario & Defense */}
      <Card className="md:col-span-2 border-primary/20 bg-primary/5">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-primary">
            <AlertOctagon className="w-5 h-5" />
            AI Threat Analysis
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <h4 className="text-sm font-semibold text-muted-foreground mb-1">Potential Attack Scenario</h4>
            <p className="text-sm leading-relaxed">{result.attackScenario}</p>
          </div>
          <div className="p-4 bg-background/50 rounded-lg border border-border">
            <h4 className="text-sm font-semibold text-primary mb-1 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" />
              Recommended Defensive Action
            </h4>
            <p className="text-sm font-mono text-muted-foreground">{result.defensiveAction}</p>
          </div>
        </CardContent>
      </Card>

      {/* Technical Breakdown */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <QrCode className="w-5 h-5 text-blue-500" />
            QR & Domain
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex justify-between items-start pb-4 border-b border-border/50">
            <div className="space-y-1">
              <p className="text-sm font-medium">QR Payload</p>
              <p className="text-xs text-muted-foreground">Analysis of encoded data</p>
            </div>
            <p className="text-sm text-right max-w-[50%]">{result.qrPayload}</p>
          </div>
          <div className="flex justify-between items-start">
            <div className="space-y-1">
              <p className="text-sm font-medium">Domain Entropy</p>
              <p className="text-xs text-muted-foreground">Randomness of characters</p>
            </div>
            <Badge variant="outline">{result.domainEntropy}</Badge>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Code className="w-5 h-5 text-green-500" />
            Structure & Merchant
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex justify-between items-start pb-4 border-b border-border/50">
            <div className="space-y-1">
              <p className="text-sm font-medium">URL Structure</p>
              <p className="text-xs text-muted-foreground">Anomaly detection</p>
            </div>
            <p className="text-sm text-right max-w-[50%]">{result.urlStructure}</p>
          </div>
          <div className="flex justify-between items-start">
            <div className="space-y-1">
              <p className="text-sm font-medium">Merchant Verification</p>
              <p className="text-xs text-muted-foreground">Ownership check</p>
            </div>
            <p className="text-sm text-right max-w-[50%]">{result.merchantVerification}</p>
          </div>
        </CardContent>
      </Card>

      <Card className="md:col-span-2">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CreditCard className="w-5 h-5 text-purple-500" />
            Brand & Payment Risk
          </CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex justify-between items-start p-3 bg-background/50 rounded border border-border">
            <div className="space-y-1">
              <p className="text-sm font-medium">Brand Legitimacy</p>
              <p className="text-xs text-muted-foreground">Impersonation detection</p>
            </div>
             <p className="text-sm text-right max-w-[50%]">{result.brandLegitimacy}</p>
          </div>
          <div className="flex justify-between items-start p-3 bg-background/50 rounded border border-border">
            <div className="space-y-1">
              <p className="text-sm font-medium">Payment Risk</p>
              <p className="text-xs text-muted-foreground">Redirection estimation</p>
            </div>
            <Badge variant={result.paymentRisk?.toLowerCase().includes("high") ? "destructive" : "secondary"}>
              {result.paymentRisk}
            </Badge>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
