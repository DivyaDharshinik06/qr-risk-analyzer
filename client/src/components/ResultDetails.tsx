import { 
  CheckCircle2, 
  XCircle, 
  AlertOctagon, 
  Globe, 
  CreditCard, 
  Code,
  ExternalLink
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";

interface AnalysisResult {
  domainEntropy: string;
  brandLegitimacy: string;
  urlStructure: string;
  paymentRisk: string;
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
            <Globe className="w-5 h-5 text-blue-500" />
            Domain & Structure
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex justify-between items-start pb-4 border-b border-border/50">
            <div className="space-y-1">
              <p className="text-sm font-medium">Entropy Analysis</p>
              <p className="text-xs text-muted-foreground">Randomness of characters in domain</p>
            </div>
            <Badge variant="outline">{result.domainEntropy}</Badge>
          </div>
          <div className="flex justify-between items-start">
            <div className="space-y-1">
              <p className="text-sm font-medium">URL Anomalies</p>
              <p className="text-xs text-muted-foreground">Obfuscation or redirection techniques</p>
            </div>
            <p className="text-sm text-right max-w-[50%]">{result.urlStructure}</p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CreditCard className="w-5 h-5 text-purple-500" />
            Brand & Finance
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex justify-between items-start pb-4 border-b border-border/50">
            <div className="space-y-1">
              <p className="text-sm font-medium">Brand Legitimacy</p>
              <p className="text-xs text-muted-foreground">Impersonation detection</p>
            </div>
             <p className="text-sm text-right max-w-[50%]">{result.brandLegitimacy}</p>
          </div>
          <div className="flex justify-between items-start">
            <div className="space-y-1">
              <p className="text-sm font-medium">Payment Risk</p>
              <p className="text-xs text-muted-foreground">Credential harvesting potential</p>
            </div>
            <Badge variant={result.paymentRisk === "Low" ? "secondary" : "destructive"}>
              {result.paymentRisk}
            </Badge>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
