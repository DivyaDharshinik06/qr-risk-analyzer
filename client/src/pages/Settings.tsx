import { Sidebar } from "@/components/Sidebar";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Bell, Shield, Database, Lock } from "lucide-react";

export default function Settings() {
  return (
    <div className="min-h-screen bg-background flex">
      <Sidebar />
      <main className="flex-1 p-4 md:p-8 overflow-y-auto">
        <div className="max-w-4xl mx-auto space-y-8">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-white mb-2">Settings</h1>
            <p className="text-muted-foreground">Configure global threat detection parameters and notifications.</p>
          </div>

          <div className="grid gap-6">
            {/* Detection Engine Config */}
            <Card className="glass-card">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Shield className="w-5 h-5 text-primary" />
                  <CardTitle>Detection Engine</CardTitle>
                </div>
                <CardDescription>Adjust sensitivity of heuristic analysis</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label className="text-base">Deep Packet Inspection</Label>
                    <p className="text-xs text-muted-foreground">Analyze raw HTML content for hidden scripts</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <Separator className="bg-white/5" />
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label className="text-base">Heuristic Aggression</Label>
                    <p className="text-xs text-muted-foreground">Higher levels may increase false positives</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary">Standard</Badge>
                    <Switch />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* API & Keys */}
            <Card className="glass-card">
               <CardHeader>
                <div className="flex items-center gap-2">
                  <Lock className="w-5 h-5 text-primary" />
                  <CardTitle>API Configuration</CardTitle>
                </div>
                <CardDescription>Manage keys for external threat feeds</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>VirusTotal API Key</Label>
                  <div className="flex gap-2">
                    <Input type="password" value="••••••••••••••••" readOnly className="font-mono bg-white/5" />
                    <Button variant="outline">Update</Button>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Google Safe Browsing Key</Label>
                  <div className="flex gap-2">
                    <Input type="password" value="••••••••••••••••" readOnly className="font-mono bg-white/5" />
                    <Button variant="outline">Update</Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Notifications */}
            <Card className="glass-card">
               <CardHeader>
                <div className="flex items-center gap-2">
                  <Bell className="w-5 h-5 text-primary" />
                  <CardTitle>Alerts & Notifications</CardTitle>
                </div>
                <CardDescription>Configure where critical alerts are sent</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                 <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label className="text-base">Email Critical Alerts</Label>
                    <p className="text-xs text-muted-foreground">Receive immediate email for High/Critical risks</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <Separator className="bg-white/5" />
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label className="text-base">Webhook Integration</Label>
                    <p className="text-xs text-muted-foreground">Post JSON alerts to Slack/Discord/Teams</p>
                  </div>
                  <Switch />
                </div>
              </CardContent>
            </Card>

            {/* Data Retention */}
            <Card className="glass-card">
               <CardHeader>
                <div className="flex items-center gap-2">
                  <Database className="w-5 h-5 text-primary" />
                  <CardTitle>Data Retention</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Auto-delete History</Label>
                    <p className="text-xs text-muted-foreground">Remove scan logs older than 30 days</p>
                  </div>
                  <Button variant="destructive" size="sm">Clear All History</Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
