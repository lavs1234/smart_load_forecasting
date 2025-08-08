import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Calendar, Filter, MapPin, Clock } from "lucide-react";

interface FiltersPanelProps {
  dateRange: string;
  region: string;
  hourRange: string;
  isWeekend: boolean;
  onDateRangeChange: (value: string) => void;
  onRegionChange: (value: string) => void;
  onHourRangeChange: (value: string) => void;
  onWeekendToggle: (value: boolean) => void;
  onReset: () => void;
}

export const FiltersPanel = ({
  dateRange,
  region,
  hourRange,
  isWeekend,
  onDateRangeChange,
  onRegionChange,
  onHourRangeChange,
  onWeekendToggle,
  onReset
}: FiltersPanelProps) => {
  return (
    <Card className="bg-card border-border shadow-[var(--shadow-phosphor)] border border-primary/20">
      <CardHeader>
        <CardTitle className="text-foreground flex items-center space-x-2">
          <Filter className="w-5 h-5 text-primary" />
          <span>Filters</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Date Range */}
        <div className="space-y-2">
          <Label className="text-sm font-medium flex items-center space-x-2">
            <Calendar className="w-4 h-4 text-primary" />
            <span>Date Range</span>
          </Label>
          <Select value={dateRange} onValueChange={onDateRangeChange}>
            <SelectTrigger>
              <SelectValue placeholder="Select date range" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="last-7-days">Last 7 Days</SelectItem>
              <SelectItem value="last-30-days">Last 30 Days</SelectItem>
              <SelectItem value="last-90-days">Last 90 Days</SelectItem>
              <SelectItem value="this-month">This Month</SelectItem>
              <SelectItem value="last-month">Last Month</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Region */}
        <div className="space-y-2">
          <Label className="text-sm font-medium flex items-center space-x-2">
            <MapPin className="w-4 h-4 text-primary" />
            <span>Region / Zone</span>
          </Label>
          <Select value={region} onValueChange={onRegionChange}>
            <SelectTrigger>
              <SelectValue placeholder="Select region" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Regions</SelectItem>
              <SelectItem value="north">North Zone</SelectItem>
              <SelectItem value="south">South Zone</SelectItem>
              <SelectItem value="east">East Zone</SelectItem>
              <SelectItem value="west">West Zone</SelectItem>
              <SelectItem value="central">Central Zone</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Hour Range */}
        <div className="space-y-2">
          <Label className="text-sm font-medium flex items-center space-x-2">
            <Clock className="w-4 h-4 text-primary" />
            <span>Hour of Day</span>
          </Label>
          <Select value={hourRange} onValueChange={onHourRangeChange}>
            <SelectTrigger>
              <SelectValue placeholder="Select hour range" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Hours</SelectItem>
              <SelectItem value="peak">Peak Hours (6-10, 18-22)</SelectItem>
              <SelectItem value="off-peak">Off-Peak Hours</SelectItem>
              <SelectItem value="morning">Morning (6-12)</SelectItem>
              <SelectItem value="afternoon">Afternoon (12-18)</SelectItem>
              <SelectItem value="evening">Evening (18-24)</SelectItem>
              <SelectItem value="night">Night (0-6)</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Weekend Toggle */}
        <div className="flex items-center space-x-2">
          <Switch
            id="weekend-toggle"
            checked={isWeekend}
            onCheckedChange={onWeekendToggle}
          />
          <Label htmlFor="weekend-toggle" className="text-sm font-medium">
            Weekend Only
          </Label>
        </div>

        {/* Reset Button */}
        <Button 
          variant="outline" 
          onClick={onReset}
          className="w-full border-border hover:bg-muted"
        >
          Reset Filters
        </Button>
      </CardContent>
    </Card>
  );
};