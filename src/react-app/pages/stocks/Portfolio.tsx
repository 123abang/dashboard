import { useState } from 'react';
import Header from '@/react-app/components/Header';
import KPICard from '@/react-app/components/KPICard';
import { PieChart, Pie, Cell, ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, BarChart, Bar } from 'recharts';
import { Plus, TrendingUp, TrendingDown } from 'lucide-react';

interface StockHolding {
  symbol: string;
  name: string;
  shares: number;
  avgPrice: number;
  currentPrice: number;
  value: number;
  change24h: number;
  allocation: number;
  sector: string;
}

export default function StockPortfolio() {
  
  // Mock portfolio data
  const [portfolioHoldings] = useState<StockHolding[]>([
    {
      symbol: 'AAPL',
      name: 'Apple Inc.',
      shares: 50,
      avgPrice: 150,
      currentPrice: 175,
      value: 8750,
      change24h: 2.1,
      allocation: 25,
      sector: 'Technology'
    },
    {
      symbol: 'MSFT',
      name: 'Microsoft Corp.',
      shares: 25,
      avgPrice: 280,
      currentPrice: 320,
      value: 8000,
      change24h: 1.8,
      allocation: 23,
      sector: 'Technology'
    },
    {
      symbol: 'GOOGL',
      name: 'Alphabet Inc.',
      shares: 15,
      avgPrice: 2200,
      currentPrice: 2400,
      value: 36000,
      change24h: 1.5,
      allocation: 28,
      sector: 'Technology'
    },
    {
      symbol: 'JPM',
      name: 'JPMorgan Chase',
      shares: 40,
      avgPrice: 140,
      currentPrice: 155,
      value: 6200,
      change24h: -0.8,
      allocation: 12,
      sector: 'Finance'
    },
    {
      symbol: 'JNJ',
      name: 'Johnson & Johnson',
      shares: 35,
      avgPrice: 160,
      currentPrice: 170,
      value: 5950,
      change24h: 0.5,
      allocation: 12,
      sector: 'Healthcare'
    }
  ]);

  const totalValue = portfolioHoldings.reduce((sum, holding) => sum + holding.value, 0);
  const totalInvested = portfolioHoldings.reduce((sum, holding) => sum + (holding.shares * holding.avgPrice), 0);
  const totalGain = totalValue - totalInvested;
  const totalGainPercent = (totalGain / totalInvested) * 100;

  // Portfolio performance over time (mock data)
  const performanceData = Array.from({ length: 30 }, (_, i) => ({
    date: new Date(Date.now() - (29 - i) * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    value: totalValue + (Math.random() - 0.5) * 10000
  }));

  // Sector allocation
  const sectorAllocation = portfolioHoldings.reduce((acc, holding) => {
    if (!acc[holding.sector]) {
      acc[holding.sector] = { name: holding.sector, value: 0, allocation: 0 };
    }
    acc[holding.sector].value += holding.value;
    acc[holding.sector].allocation += holding.allocation;
    return acc;
  }, {} as Record<string, { name: string; value: number; allocation: number }>);

  const sectorData = Object.values(sectorAllocation);

  const COLORS = ['#3B82F6', '#EF4444', '#10B981', '#F59E0B', '#8B5CF6'];

  const bestPerformer = portfolioHoldings.reduce((best, current) => {
    const currentGain = ((current.currentPrice - current.avgPrice) / current.avgPrice) * 100;
    const bestGain = ((best.currentPrice - best.avgPrice) / best.avgPrice) * 100;
    return currentGain > bestGain ? current : best;
  });

  const worstPerformer = portfolioHoldings.reduce((worst, current) => {
    const currentGain = ((current.currentPrice - current.avgPrice) / current.avgPrice) * 100;
    const worstGain = ((worst.currentPrice - worst.avgPrice) / worst.avgPrice) * 100;
    return currentGain < worstGain ? current : worst;
  });

  return (
    <div className="min-h-screen">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Stock Portfolio</h1>
            <p className="text-gray-400">Track your stock investments and performance</p>
          </div>
          <button className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors">
            <Plus className="w-4 h-4" />
            <span>Add Position</span>
          </button>
        </div>

        {/* Portfolio KPIs */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <KPICard
            title="Total Portfolio Value"
            value={(totalValue / 1000).toFixed(1)}
            suffix="K"
            prefix="$"
            change={totalGainPercent}
          />
          <KPICard
            title="Total Invested"
            value={(totalInvested / 1000).toFixed(1)}
            suffix="K"
            prefix="$"
          />
          <KPICard
            title="Total Gain/Loss"
            value={(totalGain / 1000).toFixed(1)}
            suffix="K"
            prefix="$"
            change={totalGainPercent}
          />
          <KPICard
            title="Best Performer"
            value={bestPerformer.symbol}
            change={((bestPerformer.currentPrice - bestPerformer.avgPrice) / bestPerformer.avgPrice) * 100}
          />
        </div>

        {/* Performance Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Portfolio Performance */}
          <div className="lg:col-span-2 bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-xl p-6">
            <h3 className="text-lg font-bold text-white mb-6">Portfolio Performance (30 Days)</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={performanceData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                  <XAxis 
                    dataKey="date" 
                    stroke="#9CA3AF"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                  />
                  <YAxis 
                    stroke="#9CA3AF"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(value) => `$${(value / 1000).toFixed(0)}K`}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#1F2937',
                      border: '1px solid #374151',
                      borderRadius: '8px',
                      color: '#F3F4F6'
                    }}
                    formatter={(value: number) => [`$${value.toLocaleString()}`, 'Portfolio Value']}
                  />
                  <Line
                    type="monotone"
                    dataKey="value"
                    stroke="#10B981"
                    strokeWidth={3}
                    dot={false}
                    activeDot={{ r: 6, fill: '#10B981' }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Top/Bottom Performers */}
          <div className="space-y-6">
            {/* Top Performer */}
            <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-xl p-4">
              <div className="flex items-center space-x-2 mb-3">
                <TrendingUp className="w-5 h-5 text-green-400" />
                <h4 className="text-md font-bold text-white">Top Performer</h4>
              </div>
              <div className="bg-green-900/20 border border-green-800/30 rounded-lg p-3">
                <div className="text-white font-medium">{bestPerformer.symbol}</div>
                <div className="text-gray-400 text-sm">{bestPerformer.name}</div>
                <div className="text-green-400 font-bold mt-1">
                  +{(((bestPerformer.currentPrice - bestPerformer.avgPrice) / bestPerformer.avgPrice) * 100).toFixed(1)}%
                </div>
              </div>
            </div>

            {/* Bottom Performer */}
            <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-xl p-4">
              <div className="flex items-center space-x-2 mb-3">
                <TrendingDown className="w-5 h-5 text-red-400" />
                <h4 className="text-md font-bold text-white">Bottom Performer</h4>
              </div>
              <div className="bg-red-900/20 border border-red-800/30 rounded-lg p-3">
                <div className="text-white font-medium">{worstPerformer.symbol}</div>
                <div className="text-gray-400 text-sm">{worstPerformer.name}</div>
                <div className="text-red-400 font-bold mt-1">
                  {(((worstPerformer.currentPrice - worstPerformer.avgPrice) / worstPerformer.avgPrice) * 100).toFixed(1)}%
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Portfolio Allocation */}
          <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-xl p-6">
            <h3 className="text-lg font-bold text-white mb-6">Portfolio Allocation</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={portfolioHoldings}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={2}
                    dataKey="allocation"
                  >
                    {portfolioHoldings.map((_, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#1F2937',
                      border: '1px solid #374151',
                      borderRadius: '8px',
                      color: '#F3F4F6'
                    }}
                    formatter={(value: number) => [`${value}%`, 'Allocation']}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            
            {/* Legend */}
            <div className="grid grid-cols-2 gap-2 mt-4">
              {portfolioHoldings.map((holding, index) => (
                <div key={holding.symbol} className="flex items-center space-x-2">
                  <div 
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: COLORS[index % COLORS.length] }}
                  ></div>
                  <span className="text-sm text-gray-300">
                    {holding.symbol}: {holding.allocation}%
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Sector Allocation */}
          <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-xl p-6">
            <h3 className="text-lg font-bold text-white mb-6">Sector Allocation</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={sectorData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                  <XAxis 
                    dataKey="name" 
                    stroke="#9CA3AF"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                  />
                  <YAxis 
                    stroke="#9CA3AF"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(value) => `${value}%`}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#1F2937',
                      border: '1px solid #374151',
                      borderRadius: '8px',
                      color: '#F3F4F6'
                    }}
                    formatter={(value: number) => [`${value}%`, 'Allocation']}
                  />
                  <Bar dataKey="allocation" fill="#3B82F6" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Holdings Table */}
        <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-xl overflow-hidden">
          <div className="p-6">
            <h3 className="text-lg font-bold text-white mb-4">Holdings</h3>
            
            {/* Desktop Table */}
            <div className="hidden lg:block overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-800">
                    <th className="text-left py-3 px-2 text-gray-400 font-medium">Stock</th>
                    <th className="text-right py-3 px-2 text-gray-400 font-medium">Shares</th>
                    <th className="text-right py-3 px-2 text-gray-400 font-medium">Avg Price</th>
                    <th className="text-right py-3 px-2 text-gray-400 font-medium">Current Price</th>
                    <th className="text-right py-3 px-2 text-gray-400 font-medium">Value</th>
                    <th className="text-right py-3 px-2 text-gray-400 font-medium">24h Change</th>
                    <th className="text-right py-3 px-2 text-gray-400 font-medium">P&L</th>
                    <th className="text-left py-3 px-2 text-gray-400 font-medium">Sector</th>
                  </tr>
                </thead>
                <tbody>
                  {portfolioHoldings.map((holding) => {
                    const pnl = (holding.currentPrice - holding.avgPrice) * holding.shares;
                    const pnlPercent = ((holding.currentPrice - holding.avgPrice) / holding.avgPrice) * 100;
                    
                    return (
                      <tr key={holding.symbol} className="border-b border-gray-800/50 hover:bg-gray-800/30 transition-colors">
                        <td className="py-4 px-2">
                          <div className="flex items-center space-x-3">
                            <div>
                              <div className="text-blue-400 font-semibold">{holding.symbol}</div>
                              <div className="text-gray-400 text-sm">{holding.name}</div>
                            </div>
                          </div>
                        </td>
                        <td className="py-4 px-2 text-right text-white">
                          {holding.shares}
                        </td>
                        <td className="py-4 px-2 text-right text-white">
                          ${holding.avgPrice.toFixed(2)}
                        </td>
                        <td className="py-4 px-2 text-right text-white">
                          ${holding.currentPrice.toFixed(2)}
                        </td>
                        <td className="py-4 px-2 text-right text-white font-medium">
                          ${holding.value.toLocaleString()}
                        </td>
                        <td className="py-4 px-2 text-right">
                          <div className={`flex items-center justify-end ${
                            holding.change24h >= 0 ? 'text-green-400' : 'text-red-400'
                          }`}>
                            {holding.change24h >= 0 ? (
                              <TrendingUp className="w-4 h-4 mr-1" />
                            ) : (
                              <TrendingDown className="w-4 h-4 mr-1" />
                            )}
                            {Math.abs(holding.change24h).toFixed(2)}%
                          </div>
                        </td>
                        <td className="py-4 px-2 text-right">
                          <div className={pnl >= 0 ? 'text-green-400' : 'text-red-400'}>
                            <div className="font-medium">
                              {pnl >= 0 ? '+' : ''}${pnl.toFixed(0)}
                            </div>
                            <div className="text-sm">
                              {pnlPercent >= 0 ? '+' : ''}{pnlPercent.toFixed(1)}%
                            </div>
                          </div>
                        </td>
                        <td className="py-4 px-2">
                          <span className="px-2 py-1 bg-gray-800 text-gray-300 text-xs rounded-full">
                            {holding.sector}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Mobile Cards */}
            <div className="lg:hidden space-y-4">
              {portfolioHoldings.map((holding) => {
                const pnl = (holding.currentPrice - holding.avgPrice) * holding.shares;
                const pnlPercent = ((holding.currentPrice - holding.avgPrice) / holding.avgPrice) * 100;
                
                return (
                  <div key={holding.symbol} className="bg-gray-800/30 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <div className="text-blue-400 font-semibold">{holding.symbol}</div>
                        <div className="text-gray-400 text-sm">{holding.name}</div>
                        <span className="px-2 py-1 bg-gray-800 text-gray-300 text-xs rounded-full">
                          {holding.sector}
                        </span>
                      </div>
                      <div className="text-right">
                        <div className="text-white font-medium">${holding.value.toLocaleString()}</div>
                        <div className={`text-sm ${pnl >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                          {pnl >= 0 ? '+' : ''}${pnl.toFixed(0)} ({pnlPercent >= 0 ? '+' : ''}{pnlPercent.toFixed(1)}%)
                        </div>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <div className="text-gray-400">Shares</div>
                        <div className="text-white">{holding.shares}</div>
                      </div>
                      <div>
                        <div className="text-gray-400">Avg Price</div>
                        <div className="text-white">${holding.avgPrice.toFixed(2)}</div>
                      </div>
                      <div>
                        <div className="text-gray-400">Current Price</div>
                        <div className="text-white">${holding.currentPrice.toFixed(2)}</div>
                      </div>
                      <div>
                        <div className="text-gray-400">24h Change</div>
                        <div className={`flex items-center ${
                          holding.change24h >= 0 ? 'text-green-400' : 'text-red-400'
                        }`}>
                          {holding.change24h >= 0 ? (
                            <TrendingUp className="w-3 h-3 mr-1" />
                          ) : (
                            <TrendingDown className="w-3 h-3 mr-1" />
                          )}
                          {Math.abs(holding.change24h).toFixed(2)}%
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
