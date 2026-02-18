import { useScans } from "@/hooks/use-scans";
import { Sidebar } from "@/components/Sidebar";
import { format } from "date-fns";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Loader2, ShieldAlert, ShieldCheck } from "lucide-react";
import { Link } from "wouter";

export default function History() {
  const { data: scans, isLoading, error } = useScans();

  const getRiskBadge = (score: number) => {
    if (score < 30) return <Badge variant="outline" className="text-green-500 border-green-500/50 bg-green-500/10 hover:bg-green-500/20">Safe</Badge>;
    if (score < 70) return <Badge variant="outline" className="text-yellow-500 border-yellow-500/50 bg-yellow-500/10 hover:bg-yellow-500/20">Warning</Badge>;
    return <Badge variant="outline" className="text-red-500 border-red-500/50 bg-red-500/10 hover:bg-red-500/20">Critical</Badge>;
  };

  return (
    <div className="min-h-screen bg-background flex">
      <Sidebar />
      <main className="flex-1 p-4 md:p-8 overflow-y-auto">
        <div className="max-w-5xl mx-auto space-y-8">
          <div className="flex justify-between items-center">
            <h1 className="text-3xl font-bold tracking-tight text-white">Scan History</h1>
          </div>

          <Card className="glass-card">
            <CardHeader>
              <CardTitle>Recent Analysis Logs</CardTitle>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <div className="flex justify-center py-12">
                  <Loader2 className="w-8 h-8 animate-spin text-primary" />
                </div>
              ) : error ? (
                <div className="text-red-500 text-center py-8">Failed to load history</div>
              ) : scans?.length === 0 ? (
                <div className="text-center py-12 text-muted-foreground">
                  No scans recorded yet.
                </div>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow className="hover:bg-transparent border-white/5">
                      <TableHead className="w-[100px]">ID</TableHead>
                      <TableHead>Target URL</TableHead>
                      <TableHead>Risk Score</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Date</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {scans?.map((scan: any) => (
                      <TableRow key={scan.id} className="cursor-pointer hover:bg-white/5 border-white/5">
                        <TableCell className="font-mono text-xs text-muted-foreground">#{scan.id.toString().padStart(4, '0')}</TableCell>
                        <TableCell className="font-mono text-sm max-w-[300px] truncate" title={scan.url}>
                          {scan.url}
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            {scan.riskScore > 50 ? <ShieldAlert className="w-4 h-4 text-red-500" /> : <ShieldCheck className="w-4 h-4 text-green-500" />}
                            <span className="font-bold">{scan.riskScore}</span>
                          </div>
                        </TableCell>
                        <TableCell>{getRiskBadge(scan.riskScore)}</TableCell>
                        <TableCell className="text-right text-muted-foreground">
                          {format(new Date(scan.createdAt), "MMM d, HH:mm")}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
