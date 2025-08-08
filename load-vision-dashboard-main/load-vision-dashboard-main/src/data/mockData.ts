// Mock data for the Smart Load Forecasting Dashboard

export const generateTimeSeriesData = (days: number = 30) => {
  const data = [];
  const now = new Date();
  
  for (let i = days * 24; i >= 0; i--) {
    const time = new Date(now.getTime() - i * 60 * 60 * 1000);
    const hour = time.getHours();
    const isWeekend = time.getDay() === 0 || time.getDay() === 6;
    
    // Base load with daily pattern
    let baseLoad = 800 + Math.sin((hour - 6) * Math.PI / 12) * 300;
    
    // Weekend adjustment
    if (isWeekend) {
      baseLoad *= 0.85;
    }
    
    // Peak hours adjustment
    if (hour >= 7 && hour <= 9 || hour >= 18 && hour <= 21) {
      baseLoad *= 1.3;
    }
    
    // Add some randomness
    const actual = Math.max(100, baseLoad + (Math.random() - 0.5) * 200);
    const forecast = actual + (Math.random() - 0.5) * 100; // Some forecast error
    
    data.push({
      time: time.toISOString().split('T')[1].substring(0, 5),
      date: time.toISOString().split('T')[0],
      actual: Math.round(actual),
      forecast: Math.round(forecast),
      hour: hour,
      day: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][time.getDay()],
      isWeekend,
      region: ['north', 'south', 'east', 'west', 'central'][Math.floor(Math.random() * 5)],
      timestamp: time.getTime(),
      fullDate: time
    });
  }
  
  return data;
};

export const generateErrorData = () => {
  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  return days.map(day => ({
    day,
    error: Math.random() * 15 + 2 // 2-17% error range
  }));
};

export const generateHeatmapData = () => {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const data = [];
  
  for (const day of days) {
    for (let hour = 0; hour < 24; hour++) {
      const isWeekend = day === 'Sat' || day === 'Sun';
      const isPeakHour = hour >= 7 && hour <= 9 || hour >= 18 && hour <= 21;
      
      let load = 600 + Math.sin((hour - 6) * Math.PI / 12) * 200;
      
      if (isWeekend) load *= 0.8;
      if (isPeakHour) load *= 1.4;
      
      load += (Math.random() - 0.5) * 100;
      
      data.push({
        hour,
        day,
        load: Math.max(100, Math.round(load))
      });
    }
  }
  
  return data;
};

export const generateKPIData = () => {
  const timeSeriesData = generateTimeSeriesData(30);
  const totalActual = timeSeriesData.reduce((sum, item) => sum + item.actual, 0);
  const totalForecast = timeSeriesData.reduce((sum, item) => sum + item.forecast, 0);
  const peakLoad = Math.max(...timeSeriesData.map(item => item.actual));
  
  // Calculate MAE and Accuracy
  const errors = timeSeriesData.map(item => Math.abs(item.actual - item.forecast));
  const mae = errors.reduce((sum, error) => sum + error, 0) / errors.length;
  const mape = timeSeriesData.reduce((sum, item) => {
    return sum + Math.abs((item.actual - item.forecast) / item.actual);
  }, 0) / timeSeriesData.length;
  const accuracy = Math.max(0, (1 - mape) * 100);
  
  return {
    totalActual: Math.round(totalActual),
    totalForecast: Math.round(totalForecast),
    peakLoad: Math.round(peakLoad),
    accuracy: Math.round(accuracy * 10) / 10,
    mae: Math.round(mae * 10) / 10
  };
};

export const generateInsights = () => {
  const insights = [
    {
      type: "peak" as const,
      message: "Peak load observed at 8:30 AM today (1,247 kW), 15% above forecast",
      severity: "medium" as const,
      time: "Today 8:30 AM"
    },
    {
      type: "anomaly" as const,
      message: "Unusual load pattern detected in North Zone during evening hours",
      severity: "high" as const,
      time: "Yesterday 7:00 PM"
    },
    {
      type: "trend" as const,
      message: "Weekend consumption is 20% lower than weekdays, as expected",
      severity: "low" as const,
      time: "Last weekend"
    },
    {
      type: "low" as const,
      message: "Minimum load recorded at 3:15 AM (432 kW), within normal range",
      severity: "low" as const,
      time: "Today 3:15 AM"
    }
  ];
  
  return insights;
};

export const mockTemperatureData = () => {
  return Array.from({ length: 100 }, () => ({
    temperature: Math.random() * 40 + 5, // 5-45°C
    load: Math.random() * 1000 + 500     // 500-1500 kW
  }));
};