import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { KPICard } from "@/components/dashboard/KPICard";
import { LoadChart } from "@/components/dashboard/LoadChart";
import { FiltersPanel } from "@/components/dashboard/FiltersPanel";
import { Button } from "@/components/ui/button";
import { 
  generateTimeSeriesData, 
  generateInsights
} from "@/data/mockData";
import { Zap, Activity, TrendingUp, Target, Calculator, BarChart3 } from "lucide-react";

// Filtering function
const filterTimeSeriesData = (data: any[], filters: {
  dateRange: string;
  region: string;
  hourRange: string;
  isWeekend: boolean;
}) => {
  let filteredData = [...data];

  // Filter by date range
  const now = new Date();
  let startDate: Date;
  switch (filters.dateRange) {
    case "last-7-days":
      startDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
      break;
    case "last-30-days":
      startDate = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
      break;
    case "last-90-days":
      startDate = new Date(now.getTime() - 90 * 24 * 60 * 60 * 1000);
      break;
    case "this-month":
      startDate = new Date(now.getFullYear(), now.getMonth(), 1);
      break;
    case "last-month":
      startDate = new Date(now.getFullYear(), now.getMonth() - 1, 1);
      break;
    default:
      startDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
  }
  
  filteredData = filteredData.filter(item => item.timestamp >= startDate.getTime());

  // Filter by region
  if (filters.region !== "all") {
    filteredData = filteredData.filter(item => item.region === filters.region);
  }

  // Filter by hour range
  if (filters.hourRange !== "all") {
    filteredData = filteredData.filter(item => {
      const hour = item.hour;
      switch (filters.hourRange) {
        case "peak":
          return (hour >= 6 && hour <= 10) || (hour >= 18 && hour <= 22);
        case "off-peak":
          return !((hour >= 6 && hour <= 10) || (hour >= 18 && hour <= 22));
        case "morning":
          return hour >= 6 && hour < 12;
        case "afternoon":
          return hour >= 12 && hour < 18;
        case "evening":
          return hour >= 18 && hour < 24;
        case "night":
          return hour >= 0 && hour < 6;
        default:
          return true;
      }
    });
  }

  // Filter by weekend
  if (filters.isWeekend) {
    filteredData = filteredData.filter(item => item.isWeekend);
  }

  return filteredData;
};

const Index = () => {
  const navigate = useNavigate();
  // Raw data state (unfiltered)
  const [rawTimeSeriesData, setRawTimeSeriesData] = useState(generateTimeSeriesData());
  
  // State for filters
  const [dateRange, setDateRange] = useState("last-7-days");
  const [region, setRegion] = useState("all");
  const [hourRange, setHourRange] = useState("all");
  const [isWeekend, setIsWeekend] = useState(false);
  const [lastUpdated, setLastUpdated] = useState("");

  // Filtered data (computed from raw data and filters)
  const timeSeriesData = filterTimeSeriesData(rawTimeSeriesData, {
    dateRange,
    region,
    hourRange,
    isWeekend
  });


  useEffect(() => {
    setLastUpdated(new Date().toLocaleString());
  }, []);

  // Calculate KPI data based on filtered time series data
  const calculateKPIFromFiltered = (data: any[]) => {
    if (data.length === 0) {
      return {
        totalActual: 0,
        totalForecast: 0,
        peakLoad: 0,
        accuracy: 0,
        mae: 0
      };
    }

    const totalActual = data.reduce((sum, item) => sum + item.actual, 0);
    const totalForecast = data.reduce((sum, item) => sum + item.forecast, 0);
    const peakLoad = Math.max(...data.map(item => item.actual));
    
    // Calculate MAE and Accuracy
    const errors = data.map(item => Math.abs(item.actual - item.forecast));
    const mae = errors.reduce((sum, error) => sum + error, 0) / errors.length;
    const mape = data.reduce((sum, item) => {
      return sum + Math.abs((item.actual - item.forecast) / item.actual);
    }, 0) / data.length;
    const accuracy = Math.max(0, (1 - mape) * 100);
    
    return {
      totalActual: Math.round(totalActual),
      totalForecast: Math.round(totalForecast),
      peakLoad: Math.round(peakLoad),
      accuracy: Math.round(accuracy * 10) / 10,
      mae: Math.round(mae * 10) / 10
    };
  };

  const kpiData = calculateKPIFromFiltered(timeSeriesData);

  const handleRefresh = () => {
    setRawTimeSeriesData(generateTimeSeriesData());
    setLastUpdated(new Date().toLocaleString());
  };

  const handleResetFilters = () => {
    setDateRange("last-7-days");
    setRegion("all");
    setHourRange("all");
    setIsWeekend(false);
  };
  
  // Get current date range label for display
  const getDateRangeLabel = () => {
    switch (dateRange) {
      case "last-7-days": return "Last 7 Days";
      case "last-30-days": return "Last 30 Days";
      case "last-90-days": return "Last 90 Days";
      case "this-month": return "This Month";
      case "last-month": return "Last Month";
      default: return "Last 7 Days";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-background/80 p-4 space-y-6">
      {/* Navigation */}
      <div className="flex justify-end">
        <Button 
          onClick={() => navigate("/insights")}
          variant="outline"
          className="flex items-center gap-2"
        >
          <BarChart3 className="w-4 h-4" />
          Insights & Anomalies
        </Button>
      </div>

      {/* Header */}
      <DashboardHeader 
        onRefresh={handleRefresh}
        lastUpdated={lastUpdated}
        dateRange={getDateRangeLabel()}
      />

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Filters Panel */}
        <div className="lg:col-span-1">
          <FiltersPanel
            dateRange={dateRange}
            region={region}
            hourRange={hourRange}
            isWeekend={isWeekend}
            onDateRangeChange={setDateRange}
            onRegionChange={setRegion}
            onHourRangeChange={setHourRange}
            onWeekendToggle={setIsWeekend}
            onReset={handleResetFilters}
          />
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3 space-y-6">
          {/* KPI Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <KPICard
              title="Total Actual Load"
              value={kpiData.totalActual.toLocaleString()}
              unit="kW"
              trend="up"
              trendValue="+5.2%"
              icon={<Zap className="w-4 h-4" />}
            />
            <KPICard
              title="Total Forecast Load"
              value={kpiData.totalForecast.toLocaleString()}
              unit="kW"
              trend="up"
              trendValue="+4.8%"
              icon={<Activity className="w-4 h-4" />}
            />
            <KPICard
              title="Peak Load"
              value={kpiData.peakLoad.toLocaleString()}
              unit="kW"
              trend="down"
              trendValue="-2.1%"
              icon={<TrendingUp className="w-4 h-4" />}
            />
            <KPICard
              title="Forecast Accuracy"
              value={kpiData.accuracy}
              unit="%"
              trend="up"
              trendValue="+1.3%"
              icon={<Target className="w-4 h-4" />}
            />
            <KPICard
              title="Mean Absolute Error"
              value={kpiData.mae}
              unit="kW"
              trend="down"
              trendValue="-0.8%"
              icon={<Calculator className="w-4 h-4" />}
            />
          </div>

          {/* Main Chart */}
          <div className="grid grid-cols-1 gap-6">
            <LoadChart data={timeSeriesData} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
