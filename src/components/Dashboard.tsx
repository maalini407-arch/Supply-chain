import React, { useState } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  LineChart, Line, PieChart, Pie, Cell
} from 'recharts';
import { 
  Activity, AlertTriangle, ArrowRight, BarChart3, CheckCircle2, 
  ChevronRight, Database, Globe, Layers, LayoutDashboard, 
  Package, Settings, ShieldAlert, Truck, Zap 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Separator } from '@/components/ui/separator';
import { SAMPLE_DATA } from '../constants';
import { analyzeSupplyChain } from '../services/geminiService';
import { AnalysisResult, SupplyChainData } from '../types';

const COLORS = ['#141414', '#4a4a4a', '#8e8e8e', '#c0c0c0'];

export default function Dashboard() {
  const [data, setData] = useState<SupplyChainData>(SAMPLE_DATA);
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleRunAnalysis = async () => {
    setIsAnalyzing(true);
    try {
      const result = await analyzeSupplyChain(data);
      setAnalysis(result);
    } catch (error) {
      console.error(error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="min-h-screen p-6 relative">
      <div className="technical-grid" />
      
      {/* Header */}
      <header className="flex justify-between items-end mb-8 border-b border-ink/20 pb-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Activity className="w-5 h-5" />
            <span className="text-[10px] font-mono uppercase tracking-[0.2em] opacity-60">System Status: Operational</span>
          </div>
          <h1 className="text-4xl font-bold tracking-tighter uppercase italic serif">Supply Intelligence</h1>
        </div>
        <div className="flex gap-4 items-center">
          <div className="text-right hidden md:block">
            <p className="text-[10px] font-mono uppercase opacity-60">Last Sync</p>
            <p className="text-xs font-mono">{new Date().toLocaleTimeString()}</p>
          </div>
          <Button 
            onClick={handleRunAnalysis} 
            disabled={isAnalyzing}
            className="bg-ink text-bg hover:bg-ink/90 font-mono text-xs uppercase tracking-widest px-6 py-6"
          >
            {isAnalyzing ? (
              <Zap className="w-4 h-4 animate-pulse mr-2" />
            ) : (
              <Zap className="w-4 h-4 mr-2" />
            )}
            {isAnalyzing ? 'Processing...' : 'Run Analysis'}
          </Button>
        </div>
      </header>

      <main className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Data Input/View */}
        <div className="lg:col-span-4 space-y-6">
          <Card className="bg-transparent border-ink/20 shadow-none rounded-none">
            <CardHeader className="border-b border-ink/10 pb-4">
              <div className="flex items-center gap-2">
                <Database className="w-4 h-4" />
                <CardTitle className="text-sm font-mono uppercase tracking-widest">Input Parameters</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <Tabs defaultValue="market" className="w-full">
                <TabsList className="w-full bg-transparent border-b border-ink/10 rounded-none h-10 p-0">
                  <TabsTrigger value="market" className="flex-1 rounded-none data-[state=active]:bg-ink data-[state=active]:text-bg text-[10px] uppercase font-mono">Market</TabsTrigger>
                  <TabsTrigger value="suppliers" className="flex-1 rounded-none data-[state=active]:bg-ink data-[state=active]:text-bg text-[10px] uppercase font-mono">Suppliers</TabsTrigger>
                  <TabsTrigger value="logistics" className="flex-1 rounded-none data-[state=active]:bg-ink data-[state=active]:text-bg text-[10px] uppercase font-mono">Logistics</TabsTrigger>
                </TabsList>
                
                <ScrollArea className="h-[400px]">
                  <TabsContent value="market" className="m-0 p-4">
                    <Table>
                      <TableHeader>
                        <TableRow className="hover:bg-transparent border-ink/10">
                          <TableHead className="col-header">Product</TableHead>
                          <TableHead className="col-header text-right">Price</TableHead>
                          <TableHead className="col-header text-right">Trend</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {data.marketConditions.map((m, i) => (
                          <TableRow key={i} className="data-row border-ink/5">
                            <TableCell className="text-xs font-medium">{m.product}</TableCell>
                            <TableCell className="text-right data-value text-xs">₹{m.currentPrice.toLocaleString('en-IN')}</TableCell>
                            <TableCell className="text-right">
                              <Badge variant="outline" className={`text-[9px] uppercase font-mono ${m.trend === 'up' ? 'text-red-600' : m.trend === 'down' ? 'text-green-600' : 'text-blue-600'}`}>
                                {m.trend}
                              </Badge>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </TabsContent>
                  
                  <TabsContent value="suppliers" className="m-0 p-4">
                    <Table>
                      <TableHeader>
                        <TableRow className="hover:bg-transparent border-ink/10">
                          <TableHead className="col-header">Supplier</TableHead>
                          <TableHead className="col-header text-right">OTD %</TableHead>
                          <TableHead className="col-header text-right">Lead</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {data.supplierPerformance.map((s, i) => (
                          <TableRow key={i} className="data-row border-ink/5">
                            <TableCell className="text-xs font-medium">{s.supplierName}</TableCell>
                            <TableCell className="text-right data-value text-xs">{s.onTimeDeliveryRate}%</TableCell>
                            <TableCell className="text-right data-value text-xs">{s.leadTimeDays}d</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </TabsContent>

                  <TabsContent value="logistics" className="m-0 p-4">
                    <Table>
                      <TableHeader>
                        <TableRow className="hover:bg-transparent border-ink/10">
                          <TableHead className="col-header">Route</TableHead>
                          <TableHead className="col-header text-right">Cost</TableHead>
                          <TableHead className="col-header text-right">Tariff</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {data.logisticsCosts.map((l, i) => (
                          <TableRow key={i} className="data-row border-ink/5">
                            <TableCell className="text-xs font-medium">{l.route}</TableCell>
                            <TableCell className="text-right data-value text-xs">₹{l.transportCost.toLocaleString('en-IN')}</TableCell>
                            <TableCell className="text-right data-value text-xs">₹{l.tariffs.toLocaleString('en-IN')}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </TabsContent>
                </ScrollArea>
              </Tabs>
            </CardContent>
          </Card>

          <Card className="bg-transparent border-ink/20 shadow-none rounded-none">
            <CardHeader className="border-b border-ink/10 pb-4">
              <div className="flex items-center gap-2">
                <BarChart3 className="w-4 h-4" />
                <CardTitle className="text-sm font-mono uppercase tracking-widest">Regional Demand (Units)</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="p-4 h-[250px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data.demandPatterns}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#14141420" />
                  <XAxis dataKey="region" tick={{fontSize: 10, fontFamily: 'monospace'}} />
                  <YAxis tick={{fontSize: 10, fontFamily: 'monospace'}} />
                  <Tooltip 
                    contentStyle={{backgroundColor: '#141414', color: '#E4E3E0', border: 'none', fontFamily: 'monospace', fontSize: '10px'}}
                    itemStyle={{color: '#E4E3E0'}}
                  />
                  <Bar dataKey="forecastedDemand" fill="#141414" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Right Column: Analysis Results */}
        <div className="lg:col-span-8 space-y-6">
          <AnimatePresence mode="wait">
            {!analysis ? (
              <motion.div 
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="h-full flex flex-col items-center justify-center border-2 border-dashed border-ink/10 rounded-none p-12 text-center"
              >
                <div className="w-16 h-16 bg-ink/5 rounded-full flex items-center justify-center mb-4">
                  <Zap className="w-8 h-8 opacity-20" />
                </div>
                <h3 className="text-xl italic serif mb-2">Awaiting Intelligence Processing</h3>
                <p className="text-sm opacity-60 max-w-md font-sans">
                  Initialize the analysis engine to generate optimization strategies, risk assessments, and scenario planning based on Indian supply chain metrics.
                </p>
                <Button 
                  variant="outline" 
                  onClick={handleRunAnalysis}
                  className="mt-6 border-ink/20 hover:bg-ink hover:text-bg font-mono text-[10px] uppercase tracking-widest"
                >
                  Start Engine
                </Button>
              </motion.div>
            ) : (
              <motion.div 
                key="results"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                {/* Executive Summary */}
                <Card className="bg-ink text-bg border-none shadow-2xl rounded-none overflow-hidden relative">
                  <div className="absolute top-0 right-0 p-4 opacity-10">
                    <ShieldAlert className="w-32 h-32" />
                  </div>
                  <CardHeader>
                    <div className="flex items-center gap-2 mb-2">
                      <Badge className="bg-bg text-ink hover:bg-bg/90 rounded-none font-mono text-[9px] uppercase tracking-tighter">India Intelligence Report</Badge>
                      <span className="text-[10px] font-mono opacity-50">ID: SC-IN-{Math.floor(Math.random() * 10000)}</span>
                    </div>
                    <CardTitle className="text-2xl italic serif">Executive Summary</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-lg leading-relaxed opacity-90 font-sans">
                      {analysis.summary}
                    </p>
                    <div className="mt-6 flex flex-wrap gap-4">
                      {analysis.criticalActions.map((action, i) => (
                        <div key={i} className="flex items-center gap-2 bg-bg/10 px-3 py-2 border border-bg/20">
                          <AlertTriangle className="w-4 h-4 text-yellow-400" />
                          <span className="text-xs font-mono uppercase tracking-tight">{action}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Strategies & Scenarios */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Optimization Strategies */}
                  <Card className="bg-transparent border-ink/20 shadow-none rounded-none">
                    <CardHeader className="border-b border-ink/10">
                      <div className="flex items-center gap-2">
                        <Zap className="w-4 h-4" />
                        <CardTitle className="text-sm font-mono uppercase tracking-widest">Optimization Strategies</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent className="p-0">
                      <ScrollArea className="h-[400px]">
                        <div className="divide-y divide-ink/10">
                          {analysis.strategies.map((strategy, i) => (
                            <div key={i} className="p-4 space-y-3">
                              <div className="flex justify-between items-start">
                                <Badge variant="outline" className="rounded-none font-mono text-[9px] uppercase">{strategy.category}</Badge>
                                <Badge className={`rounded-none font-mono text-[9px] uppercase ${
                                  strategy.impact === 'High' ? 'bg-red-600' : strategy.impact === 'Medium' ? 'bg-yellow-600' : 'bg-green-600'
                                }`}>
                                  {strategy.impact} Impact
                                </Badge>
                              </div>
                              <h4 className="font-bold text-sm italic serif">{strategy.suggestion}</h4>
                              <ul className="space-y-2">
                                {strategy.actionableSteps.map((step, j) => (
                                  <li key={j} className="flex items-start gap-2 text-xs opacity-70">
                                    <ChevronRight className="w-3 h-3 mt-0.5 shrink-0" />
                                    <span>{step}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      </ScrollArea>
                    </CardContent>
                  </Card>

                  {/* Scenario Planning */}
                  <Card className="bg-transparent border-ink/20 shadow-none rounded-none">
                    <CardHeader className="border-b border-ink/10">
                      <div className="flex items-center gap-2">
                        <Layers className="w-4 h-4" />
                        <CardTitle className="text-sm font-mono uppercase tracking-widest">Scenario Planning</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent className="p-4 space-y-6">
                      {analysis.scenarios.map((scenario, i) => (
                        <div key={i} className="space-y-2 border-l-2 border-ink/20 pl-4">
                          <div className="flex justify-between items-center">
                            <span className="text-[10px] font-mono uppercase opacity-60">{scenario.scenario}</span>
                            <span className="text-xs font-mono font-bold">₹{scenario.estimatedCost.toLocaleString('en-IN')}</span>
                          </div>
                          <p className="text-xs font-medium italic serif">{scenario.outcome}</p>
                          <div className="flex items-center gap-1">
                            <span className="text-[9px] font-mono uppercase opacity-40">Risk:</span>
                            <span className={`text-[9px] font-mono uppercase font-bold ${
                              scenario.riskLevel === 'High' ? 'text-red-600' : scenario.riskLevel === 'Medium' ? 'text-yellow-600' : 'text-green-600'
                            }`}>
                              {scenario.riskLevel}
                            </span>
                          </div>
                        </div>
                      ))}
                      
                      <Separator className="bg-ink/10" />
                      
                      <div className="space-y-3">
                        <h4 className="text-[10px] font-mono uppercase tracking-widest opacity-60">Identified Bottlenecks</h4>
                        <div className="flex flex-wrap gap-2">
                          {analysis.bottlenecks.map((b, i) => (
                            <Badge key={i} variant="secondary" className="bg-ink/5 text-ink rounded-none text-[9px] border-none">
                              {b}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      {/* Footer / Status Bar */}
      <footer className="mt-12 border-t border-ink/10 pt-4 flex justify-between items-center text-[10px] font-mono uppercase opacity-40">
        <div className="flex gap-6">
          <span>&copy; 2026 Supply Intelligence Systems</span>
          <span>Encrypted Connection Secure</span>
        </div>
        <div className="flex gap-4">
          <div className="flex items-center gap-1">
            <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
            <span>AI Core Active</span>
          </div>
          <span>v4.2.0-stable</span>
        </div>
      </footer>
    </div>
  );
}
