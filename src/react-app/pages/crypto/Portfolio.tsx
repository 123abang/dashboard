import { useState } from 'react';
import Header from '@/react-app/components/Header';
import KPICard from '@/react-app/components/KPICard';
import { PieChart, Pie, Cell, ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import { Plus, TrendingUp, TrendingDown } from 'lucide-react';

interface PortfolioHolding {
  id: string;
  symbol: string;
  name: string;
  amount: number;
  avgPrice: number;
  currentPrice: number;
  value: number;
  change24h: number;
  allocation: number;
}

export default function CryptoPortfolio() {
  
  // Mock portfolio data
  const [portfolioHoldings] = useState<PortfolioHolding[]>([
    {
      id: 'bitcoin',
      symbol: 'BTC',
      name: 'Bitcoin',
      amount: 0.5,
      avgPrice: 42000,
      currentPrice: 45000,
      value: 22500,
      change24h: 2.5,
      allocation: 45
    },
    {
      id: 'ethereum',
      symbol: 'ETH',
      name: 'Ethereum',
      amount: 5.2,
      avgPrice: 2800,
      currentPrice: 3100,
      value: 16120,
      change24h: 1.8,
      allocation: 32
    },
    {
      id: 'cardano',
      symbol: 'ADA',
      name: 'Cardano',
      amount: 8000,
      avgPrice: 0.45,
      currentPrice: 0.52,
      value: 4160,
      change24h: -0.8,
      allocation: 8
    },
    {
      id: 'solana',
      symbol: 'SOL',
      name: 'Solana',
      amount: 35,
      avgPrice: 80,
      currentPrice: 95,
      value: 3325,
      change24h: 4.2,
      allocation: 7
    },
    {
      id: 'chainlink',
      symbol: 'LINK',
      name: 'Chainlink',
      amount: 250,
      avgPrice: 12,
      currentPrice: 15.8,
      value: 3950,
      change24h: 3.1,
      allocation: 8
    }
  ]);

  const totalValue = portfolioHoldings.reduce((sum, holding) => sum + holding.value, 0);
  const totalInvested = portfolioHoldings.reduce((sum, holding) => sum + (holding.amount * holding.avgPrice), 0);
  const totalGain = totalValue - totalInvested;
  const totalGainPercent = (totalGain / totalInvested) * 100;

  // Portfolio performance over time (mock data)
  const performanceData = Array.from({ length: 30 }, (_, i) => ({
    date: new Date(Date.now() - (29 - i) * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    value: totalValue + (Math.random() - 0.5) * 5000
  }));

  const COLORS = ['#F59E0B', '#EF4444', '#10B981', '#3B82F6', '#8B5CF6'];

  return (
    <div className="min-h-screen">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Crypto Portfolio</h1>
            <p className="text-gray-400">Track your cryptocurrency investments</p>
          </div>
          <button className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors">
            <Plus className="w-4 h-4" />
            <span>Add Asset</span>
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
            value="SOL"
            change={4.2}
          />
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
                <div key={holding.id} className="flex items-center space-x-2">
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

          {/* Portfolio Performance */}
          <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-xl p-6">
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
                    strokeWidth={2}
                    dot={false}
                    activeDot={{ r: 4, fill: '#10B981' }}
                  />
                </LineChart>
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
                    <th className="text-left py-3 px-2 text-gray-400 font-medium">Asset</th>
                    <th className="text-right py-3 px-2 text-gray-400 font-medium">Holdings</th>
                    <th className="text-right py-3 px-2 text-gray-400 font-medium">Avg Price</th>
                    <th className="text-right py-3 px-2 text-gray-400 font-medium">Current Price</th>
                    <th className="text-right py-3 px-2 text-gray-400 font-medium">Value</th>
                    <th className="text-right py-3 px-2 text-gray-400 font-medium">24h Change</th>
                    <th className="text-right py-3 px-2 text-gray-400 font-medium">P&L</th>
                  </tr>
                </thead>
                <tbody>
                  {portfolioHoldings.map((holding) => {
                    const pnl = holding.value - (holding.amount * holding.avgPrice);
                    const pnlPercent = (pnl / (holding.amount * holding.avgPrice)) * 100;
                    
                    return (
                      <tr key={holding.id} className="border-b border-gray-800/50 hover:bg-gray-800/30 transition-colors">
                        <td className="py-4 px-2">
                          <div className="flex items-center space-x-3">
                            <div>
                              <div className="text-white font-medium">{holding.name}</div>
                              <div className="text-gray-400 text-sm">{holding.symbol}</div>
                            </div>
                          </div>
                        </td>
                        <td className="py-4 px-2 text-right text-white">
                          {holding.amount} {holding.symbol}
                        </td>
                        <td className="py-4 px-2 text-right text-white">
                          ${holding.avgPrice.toLocaleString()}
                        </td>
                        <td className="py-4 px-2 text-right text-white">
                          ${holding.currentPrice.toLocaleString()}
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
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Mobile Cards */}
            <div className="lg:hidden space-y-4">
              {portfolioHoldings.map((holding) => {
                const pnl = holding.value - (holding.amount * holding.avgPrice);
                const pnlPercent = (pnl / (holding.amount * holding.avgPrice)) * 100;
                
                return (
                  <div key={holding.id} className="bg-gray-800/30 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <div className="text-white font-medium">{holding.name}</div>
                        <div className="text-gray-400 text-sm">{holding.symbol}</div>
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
                        <div className="text-gray-400">Holdings</div>
                        <div className="text-white">{holding.amount} {holding.symbol}</div>
                      </div>
                      <div>
                        <div className="text-gray-400">Avg Price</div>
                        <div className="text-white">${holding.avgPrice.toLocaleString()}</div>
                      </div>
                      <div>
                        <div className="text-gray-400">Current Price</div>
                        <div className="text-white">${holding.currentPrice.toLocaleString()}</div>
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
