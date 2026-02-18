import { Card, CardContent } from "@/components/ui/card";
import { AlertTriangle } from "lucide-react";
import { Link } from "wouter";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-background p-4">
      <Card className="w-full max-w-md mx-auto glass-card border-red-500/20">
        <CardContent className="pt-6">
          <div className="flex mb-4 gap-2">
            <AlertTriangle className="h-8 w-8 text-red-500" />
            <h1 className="text-2xl font-bold text-foreground">404 Not Found</h1>
          </div>

          <p className="mt-4 text-sm text-muted-foreground mb-6">
            The resource you are looking for does not exist or has been moved.
          </p>
          
          <Link href="/" className="w-full inline-flex justify-center items-center px-4 py-2 bg-primary hover:bg-primary/90 text-primary-foreground rounded-md text-sm font-medium transition-colors">
            Return to Dashboard
          </Link>
        </CardContent>
      </Card>
    </div>
  );
}
