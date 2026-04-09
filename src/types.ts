
export interface MarketCondition {
  product: string;
  currentPrice: number;
  trend: 'up' | 'down' | 'stable';
  competitorPrice: number;
}

export interface SupplierPerformance {
  supplierName: string;
  onTimeDeliveryRate: number; // percentage
  qualityRating: number; // 1-5
  leadTimeDays: number;
}

export interface LogisticsCost {
  route: string;
  transportCost: number;
  warehousingCost: number;
  tariffs: number;
}

export interface DemandPattern {
  region: string;
  historicalSales: number;
  seasonality: string;
  forecastedDemand: number;
}

export interface SupplyChainData {
  marketConditions: MarketCondition[];
  supplierPerformance: SupplierPerformance[];
  logisticsCosts: LogisticsCost[];
  demandPatterns: DemandPattern[];
}

export interface OptimizationStrategy {
  category: 'Procurement' | 'Inventory' | 'Distribution' | 'Risk Mitigation';
  suggestion: string;
  impact: 'High' | 'Medium' | 'Low';
  actionableSteps: string[];
}

export interface ScenarioResult {
  scenario: 'Best-case' | 'Worst-case' | 'Likely-case';
  outcome: string;
  estimatedCost: number;
  riskLevel: 'Low' | 'Medium' | 'High';
}

export interface AnalysisResult {
  summary: string;
  bottlenecks: string[];
  strategies: OptimizationStrategy[];
  scenarios: ScenarioResult[];
  criticalActions: string[];
}
