import { useState, useEffect } from "react";
import { InsightsPanel } from "@/components/dashboard/InsightsPanel";
import { generateInsights } from "@/data/mockData";
import { ArrowLeft, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

const Insights = () => {
  const navigate = useNavigate();
  const [insights, setInsights] = useState(generateInsights());
  const [lastUpdated, setLastUpdated] = useState("");

  useEffect(() => {
    setLastUpdated(new Date().toLocaleString());
  }, []);

  const handleRefresh = () => {
    setInsights(generateInsights());
    setLastUpdated(new Date().toLocaleString());
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-background/80 p-4 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button
            variant="outline"
            size="sm"
            onClick={() => navigate("/")}
            className="flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </Button>
          <div className="flex items-center justify-between w-full">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Insights & Anomalies</h1>
              <p className="text-muted-foreground mt-1">
                AI-powered insights and anomaly detection for load forecasting
              </p>
            </div>
            <Button onClick={handleRefresh} variant="outline" size="sm">
              <RefreshCw className="w-4 h-4 mr-2" />
              Refresh
            </Button>
          </div>
        </div>
      </div>

      {/* Insights Content */}
      <div className="grid grid-cols-1 gap-6">
        <InsightsPanel insights={insights} />
      </div>
    </div>
  );
};

export default Insights;