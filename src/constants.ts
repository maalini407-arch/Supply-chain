
export const SAMPLE_DATA = {
  marketConditions: [
    { product: "Raw Steel (JSW)", currentPrice: 52000, trend: "up", competitorPrice: 51500 },
    { product: "Aluminum Sheets (Hindalco)", currentPrice: 195000, trend: "stable", competitorPrice: 198000 },
    { product: "Copper Wiring (Sterlite)", currentPrice: 750000, trend: "down", competitorPrice: 745000 }
  ],
  supplierPerformance: [
    { supplierName: "Tata Steel Ltd.", onTimeDeliveryRate: 94, qualityRating: 4.7, leadTimeDays: 7 },
    { supplierName: "Reliance Logistics", onTimeDeliveryRate: 88, qualityRating: 4.5, leadTimeDays: 10 },
    { supplierName: "Mahindra Logistics", onTimeDeliveryRate: 96, qualityRating: 4.3, leadTimeDays: 4 }
  ],
  logisticsCosts: [
    { route: "Mumbai -> Delhi", transportCost: 45000, warehousingCost: 12000, tariffs: 0 },
    { route: "Chennai -> Bangalore", transportCost: 28000, warehousingCost: 8000, tariffs: 0 },
    { route: "Kolkata -> Hyderabad", transportCost: 55000, warehousingCost: 15000, tariffs: 0 }
  ],
  demandPatterns: [
    { region: "North India", historicalSales: 45000, seasonality: "High in Diwali", forecastedDemand: 52000 },
    { region: "South India", historicalSales: 38000, seasonality: "Stable", forecastedDemand: 41000 },
    { region: "West India", historicalSales: 55000, seasonality: "High in Q3", forecastedDemand: 60000 },
    { region: "East India", historicalSales: 22000, seasonality: "Monsoon Impact", forecastedDemand: 25000 }
  ]
};
