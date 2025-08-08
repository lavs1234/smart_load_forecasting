import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AlertTriangle, TrendingUp, TrendingDown, Lightbulb, RefreshCw } from "lucide-react";

interface Insight {
  type: "anomaly" | "peak" | "low" | "trend";
  message: string;
  severity: "low" | "medium" | "high";
  time?: string;
}

interface InsightsPanelProps {
  insights: Insight[];
}

export const InsightsPanel = ({ insights }: InsightsPanelProps) => {
  const getIcon = (type: string) => {
    switch (type) {
      case "anomaly":
        return <AlertTriangle className="w-4 h-4" />;
      case "peak":
        return <TrendingUp className="w-4 h-4" />;
      case "low":
        return <TrendingDown className="w-4 h-4" />;
      default:
        return <Lightbulb className="w-4 h-4" />;
    }
  };

  const getVariant = (severity: string) => {
    switch (severity) {
      case "high":
        return "destructive";
      case "medium":
        return "secondary";
      default:
        return "outline";
    }
  };

  const getColor = (type: string) => {
    switch (type) {
      case "anomaly":
        return "text-destructive";
      case "peak":
        return "text-success";
      case "low":
        return "text-warning";
      default:
        return "text-primary";
    }
  };

  return (
    <Card className="bg-card border-border shadow-[var(--shadow-phosphor)] border border-primary/20">
      <CardHeader>
        <CardTitle className="text-foreground flex items-center space-x-2">
          <Lightbulb className="w-5 h-5 text-primary" />
          <span>Insights & Anomalies</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {insights.map((insight, index) => (
            <div
              key={index}
              className="flex items-start space-x-3 p-3 rounded-lg border border-border/50 hover:bg-muted/30 transition-colors"
            >
              <div className={`mt-0.5 ${getColor(insight.type)}`}>
                {getIcon(insight.type)}
              </div>
              <div className="flex-1 space-y-1">
                <p className="text-sm text-foreground">{insight.message}</p>
                {insight.time && (
                  <p className="text-xs text-muted-foreground">{insight.time}</p>
                )}
              </div>
              <Badge variant={getVariant(insight.severity) as any} className="text-xs">
                {insight.severity}
              </Badge>
            </div>
          ))}
          
          {insights.length === 0 && (
            <div className="text-center py-8 text-muted-foreground">
              <Lightbulb className="w-8 h-8 mx-auto mb-2 opacity-50" />
              <p className="text-sm">No anomalies detected</p>
              <p className="text-xs">System operating normally</p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};