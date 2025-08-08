import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface HeatmapData {
  hour: number;
  day: string;
  load: number;
}

interface HeatmapChartProps {
  data: HeatmapData[];
  title?: string;
}

export const HeatmapChart = ({ data, title = "Load by Hour and Day" }: HeatmapChartProps) => {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const hours = Array.from({ length: 24 }, (_, i) => i);
  
  const maxLoad = Math.max(...data.map(d => d.load));
  const minLoad = Math.min(...data.map(d => d.load));
  
  const getLoadForCell = (hour: number, day: string) => {
    const cell = data.find(d => d.hour === hour && d.day === day);
    return cell?.load || 0;
  };
  
  const getIntensity = (load: number) => {
    if (maxLoad === minLoad) return 0.5;
    return (load - minLoad) / (maxLoad - minLoad);
  };
  
  const getColor = (intensity: number) => {
    // Create a gradient from blue (low) to red (high)
    const blue = Math.round(255 * (1 - intensity));
    const red = Math.round(255 * intensity);
    return `rgb(${red}, ${blue}, 100)`;
  };

  return (
    <Card className="bg-card border-border shadow-[var(--shadow-phosphor)] border border-primary/20">
      <CardHeader>
        <CardTitle className="text-foreground">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-25 gap-1 text-xs">
          {/* Hour labels */}
          <div></div>
          {hours.map(hour => (
            <div key={hour} className="text-center text-muted-foreground p-1 text-[10px]">
              {hour}
            </div>
          ))}
          
          {/* Heatmap cells */}
          {days.map(day => (
            <div key={day} className="contents">
              <div className="flex items-center text-muted-foreground p-1 text-[10px]">
                {day}
              </div>
              {hours.map(hour => {
                const load = getLoadForCell(hour, day);
                const intensity = getIntensity(load);
                return (
                  <div
                    key={`${day}-${hour}`}
                    className="aspect-square rounded border border-border/20 relative group cursor-pointer"
                    style={{
                      backgroundColor: getColor(intensity),
                      opacity: 0.8
                    }}
                    title={`${day} ${hour}:00 - ${load.toLocaleString()} kW`}
                  >
                    <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/10 rounded transition-colors"></div>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
        
        {/* Legend */}
        <div className="flex items-center justify-between mt-4 text-xs text-muted-foreground">
          <span>Low Load</span>
          <div className="flex space-x-1">
            {Array.from({ length: 10 }, (_, i) => (
              <div
                key={i}
                className="w-4 h-4 rounded"
                style={{ backgroundColor: getColor(i / 9) }}
              ></div>
            ))}
          </div>
          <span>High Load</span>
        </div>
      </CardContent>
    </Card>
  );
};