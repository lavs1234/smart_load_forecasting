import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScatterChart as RechartsScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

interface ScatterChartProps {
  data: Array<{
    temperature: number;
    load: number;
  }>;
  title?: string;
}

export const ScatterChart = ({ data, title = "Temperature vs Load Correlation" }: ScatterChartProps) => {
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-card border border-border rounded-lg p-3 shadow-lg">
          <p className="text-foreground font-medium">
            Temperature: {payload[0].payload.temperature.toFixed(1)}°C
          </p>
          <p className="text-primary">
            Load: {payload[0].payload.load.toFixed(0)} kW
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <Card className="bg-card border-border shadow-[var(--shadow-phosphor)] border border-primary/20">
      <CardHeader>
        <CardTitle className="text-foreground">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <RechartsScatterChart margin={{ top: 20, right: 30, bottom: 20, left: 20 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--chart-grid))" />
            <XAxis 
              type="number" 
              dataKey="temperature" 
              name="Temperature"
              unit="°C"
              stroke="hsl(var(--muted-foreground))"
              fontSize={12}
            />
            <YAxis 
              type="number" 
              dataKey="load" 
              name="Load"
              unit="kW"
              stroke="hsl(var(--muted-foreground))"
              fontSize={12}
              tickFormatter={(value) => `${value.toLocaleString()}`}
            />
            <Tooltip content={<CustomTooltip />} />
            <Scatter 
              name="Load vs Temperature" 
              data={data} 
              fill="hsl(var(--primary))"
              fillOpacity={0.7}
            />
          </RechartsScatterChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
};