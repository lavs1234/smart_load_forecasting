import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { RefreshCw, Zap } from "lucide-react";
import powerIcon from "@/assets/power-icon.jpg";

interface DashboardHeaderProps {
  onRefresh?: () => void;
  lastUpdated?: string;
  dateRange?: string;
}

export const DashboardHeader = ({ onRefresh, lastUpdated, dateRange }: DashboardHeaderProps) => {
  return (
    <Card className="bg-gradient-to-r from-card to-card/80 border-border">
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Zap className="w-8 h-8 text-primary" />
              <div className="absolute inset-0 bg-primary/20 rounded-full blur-md animate-pulse"></div>
            </div>
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-forecast bg-clip-text text-transparent">
                Smart Load Forecasting Dashboard
              </h1>
              <div className="flex items-center space-x-4 mt-2 text-sm text-muted-foreground">
                {dateRange && <span>Period: {dateRange}</span>}
                {lastUpdated && <span>Last updated: {lastUpdated}</span>}
              </div>
            </div>
          </div>
          <Button 
            variant="outline" 
            size="sm" 
            onClick={onRefresh}
            className="border-primary/20 hover:bg-primary/10"
          >
            <RefreshCw className="w-4 h-4 mr-2" />
            Refresh
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};