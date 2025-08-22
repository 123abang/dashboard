import { useSectorPerformance } from '@/react-app/hooks/useStockData';
import Header from '@/react-app/components/Header';
import KPICard from '@/react-app/components/KPICard';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import { TrendingUp, TrendingDown, Building2 } from 'lucide-react';

export default function MarketSectors() {
  const { data: sectors, isLoading: sectorsLoading } = useSectorPerformance();

  const formatMarketCap = (marketCap: number) => {
    if (marketCap >= 1e12) return `$${(marketCap / 1e12).toFixed(1)}T`;
    if (marketCap >= 1e9) return `$${(marketCap / 1e9).toFixed(1)}B`;
    return `$${(marketCap / 1e6).toFixed(1)}M`;
  };

  // Extended sector data with more details
  const extendedSectors = sectors?.map(sector => ({
    ...sector,
    peRatio: Math.random() * 30 + 10,
    dividend: Math.random() * 5,
    volatility: Math.random() * 40 + 10,
    volume: Math.random() * 10e9 + 1e9
  })) || [];

  // Top and bottom performers
  const sortedSectors = [...extendedSectors].sort((a, b) => b.change - a.change);
  const topPerformers = sortedSectors.slice(0, 3);
  const bottomPerformers = sortedSectors.slice(-3).reverse();

  // Sector allocation pie chart data
  const allocationData = extendedSectors.map(sector => ({
    name: sector.name,
    value: sector.marketCap / 1e12, // Convert to trillions
    percentage: (sector.marketCap / extendedSectors.reduce((sum, s) => sum + s.marketCap, 0) * 100).toFixed(1)
  }));

  const COLORS = ['#3B82F6', '#EF4444', '#10B981', '#F59E0B', '#8B5CF6', '#EC4899', '#F97316', '#84CC16'];

  // Sector performance over time (mock data)
  const performanceData = Array.from({ length: 30 }, (_, i) => {
    const date = new Date(Date.now() - (29 - i) * 24 * 60 * 60 * 1000);
    return {
      date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      Technology: 100 + Math.random() * 20 - 10,
      Healthcare: 100 + Math.random() * 15 - 7,
      Finance: 100 + Math.random() * 18 - 9,
      Consumer: 100 + Math.random() * 16 - 8,
      Energy: 100 + Math.random() * 25 - 12
    };
  });

  const totalMarketCap = extendedSectors.reduce((sum, sector) => sum + sector.marketCap, 0);
  const avgChange = extendedSectors.reduce((sum, sector) => sum + sector.change, 0) / extendedSectors.length;
  const topSector = topPerformers[0];
  const bottomSector = bottomPerformers[0];

  return (
    <div className="min-h-screen">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Market Sectors</h1>
          <p className="text-gray-400">Comprehensive analysis of stock market sectors performance</p>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <KPICard
            title="Total Market Cap"
            value={formatMarketCap(totalMarketCap)}
            loading={sectorsLoading}
          />
          <KPICard
            title="Average Sector Change"
            value={avgChange.toFixed(1)}
            suffix="%"
            change={avgChange}
            loading={sectorsLoading}
          />
          <KPICard
            title="Best Performer"
            value={topSector?.name || 'Loading...'}
            change={topSector?.change}
            loading={sectorsLoading}
          />
          <KPICard
            title="Worst Performer"
            value={bottomSector?.name || 'Loading...'}
            change={bottomSector?.change}
            loading={sectorsLoading}
          />
        </div>

        {/* Performance Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Top Performers */}
          <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-xl p-6">
            <div className="flex items-center space-x-2 mb-4">
              <TrendingUp className="w-5 h-5 text-green-400" />
              <h3 className="text-lg font-bold text-white">Top Performers</h3>
            </div>
            <div className="space-y-3">
              {topPerformers.map((sector) => (
                <div key={sector.name} className="flex items-center justify-between p-3 bg-green-900/20 border border-green-800/30 rounded-lg">
                  <div>
                    <div className="text-white font-medium">{sector.name}</div>
                    <div className="text-gray-400 text-sm">{formatMarketCap(sector.marketCap)}</div>
                  </div>
                  <div className="text-green-400 font-bold">
                    +{sector.change.toFixed(1)}%
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Performers */}
          <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-xl p-6">
            <div className="flex items-center space-x-2 mb-4">
              <TrendingDown className="w-5 h-5 text-red-400" />
              <h3 className="text-lg font-bold text-white">Bottom Performers</h3>
            </div>
            <div className="space-y-3">
              {bottomPerformers.map((sector) => (
                <div key={sector.name} className="flex items-center justify-between p-3 bg-red-900/20 border border-red-800/30 rounded-lg">
                  <div>
                    <div className="text-white font-medium">{sector.name}</div>
                    <div className="text-gray-400 text-sm">{formatMarketCap(sector.marketCap)}</div>
                  </div>
                  <div className="text-red-400 font-bold">
                    {sector.change.toFixed(1)}%
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Market Allocation */}
          <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-xl p-6">
            <h3 className="text-lg font-bold text-white mb-4">Market Allocation</h3>
            {sectorsLoading ? (
              <div className="h-40 bg-gray-800/30 rounded animate-pulse"></div>
            ) : (
              <div className="h-40">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={allocationData}
                      cx="50%"
                      cy="50%"
                      innerRadius={30}
                      outerRadius={60}
                      paddingAngle={2}
                      dataKey="value"
                    >
                      {allocationData.map((_, index) => (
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
                      formatter={(value: number) => [`$${value.toFixed(1)}T`, 'Market Cap']}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            )}
            <div className="text-xs text-gray-500 text-center mt-2">
              Total: {formatMarketCap(totalMarketCap)}
            </div>
          </div>
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Sector Performance Chart */}
          <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-xl p-6">
            <h3 className="text-lg font-bold text-white mb-6">Sector Performance Comparison</h3>
            {sectorsLoading ? (
              <div className="h-64 bg-gray-800/30 rounded animate-pulse"></div>
            ) : (
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={extendedSectors}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis 
                      dataKey="name" 
                      stroke="#9CA3AF"
                      fontSize={12}
                      tickLine={false}
                      axisLine={false}
                      angle={-45}
                      textAnchor="end"
                      height={100}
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
                      formatter={(value: number) => [`${value.toFixed(2)}%`, 'Change']}
                    />
                    <Bar 
                      dataKey="change" 
                      fill="#3B82F6" 
                      radius={[4, 4, 0, 0]}
                      className="hover:opacity-80"
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>

          {/* Historical Performance */}
          <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-xl p-6">
            <h3 className="text-lg font-bold text-white mb-6">Historical Performance (30 Days)</h3>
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
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#1F2937',
                      border: '1px solid #374151',
                      borderRadius: '8px',
                      color: '#F3F4F6'
                    }}
                  />
                  <Line type="monotone" dataKey="Technology" stroke="#3B82F6" strokeWidth={2} dot={false} />
                  <Line type="monotone" dataKey="Healthcare" stroke="#10B981" strokeWidth={2} dot={false} />
                  <Line type="monotone" dataKey="Finance" stroke="#F59E0B" strokeWidth={2} dot={false} />
                  <Line type="monotone" dataKey="Consumer" stroke="#EF4444" strokeWidth={2} dot={false} />
                  <Line type="monotone" dataKey="Energy" stroke="#8B5CF6" strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Detailed Sector Table */}
        <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-xl overflow-hidden">
          <div className="p-6">
            <h3 className="text-lg font-bold text-white mb-4">Detailed Sector Analysis</h3>
            
            {/* Desktop Table */}
            <div className="hidden lg:block overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-800">
                    <th className="text-left py-3 px-2 text-gray-400 font-medium">Sector</th>
                    <th className="text-right py-3 px-2 text-gray-400 font-medium">Market Cap</th>
                    <th className="text-right py-3 px-2 text-gray-400 font-medium">Change</th>
                    <th className="text-right py-3 px-2 text-gray-400 font-medium">Stocks</th>
                    <th className="text-right py-3 px-2 text-gray-400 font-medium">Avg P/E</th>
                    <th className="text-right py-3 px-2 text-gray-400 font-medium">Dividend Yield</th>
                    <th className="text-right py-3 px-2 text-gray-400 font-medium">Volatility</th>
                  </tr>
                </thead>
                <tbody>
                  {extendedSectors.map((sector) => (
                    <tr key={sector.name} className="border-b border-gray-800/50 hover:bg-gray-800/30 transition-colors">
                      <td className="py-4 px-2">
                        <div className="flex items-center space-x-3">
                          <Building2 className="w-5 h-5 text-blue-400" />
                          <div className="text-white font-medium">{sector.name}</div>
                        </div>
                      </td>
                      <td className="py-4 px-2 text-right text-white font-medium">
                        {formatMarketCap(sector.marketCap)}
                      </td>
                      <td className="py-4 px-2 text-right">
                        <div className={`flex items-center justify-end ${
                          sector.change >= 0 ? 'text-green-400' : 'text-red-400'
                        }`}>
                          {sector.change >= 0 ? (
                            <TrendingUp className="w-4 h-4 mr-1" />
                          ) : (
                            <TrendingDown className="w-4 h-4 mr-1" />
                          )}
                          {sector.change >= 0 ? '+' : ''}{sector.change.toFixed(1)}%
                        </div>
                      </td>
                      <td className="py-4 px-2 text-right text-gray-400">
                        {sector.stocks}
                      </td>
                      <td className="py-4 px-2 text-right text-white">
                        {sector.peRatio.toFixed(1)}
                      </td>
                      <td className="py-4 px-2 text-right text-white">
                        {sector.dividend.toFixed(2)}%
                      </td>
                      <td className="py-4 px-2 text-right text-gray-400">
                        {sector.volatility.toFixed(1)}%
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Cards */}
            <div className="lg:hidden space-y-4">
              {extendedSectors.map((sector) => (
                <div key={sector.name} className="bg-gray-800/30 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <Building2 className="w-5 h-5 text-blue-400" />
                      <div className="text-white font-medium">{sector.name}</div>
                    </div>
                    <div className={`flex items-center ${
                      sector.change >= 0 ? 'text-green-400' : 'text-red-400'
                    }`}>
                      {sector.change >= 0 ? (
                        <TrendingUp className="w-4 h-4 mr-1" />
                      ) : (
                        <TrendingDown className="w-4 h-4 mr-1" />
                      )}
                      {sector.change >= 0 ? '+' : ''}{sector.change.toFixed(1)}%
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <div className="text-gray-400">Market Cap</div>
                      <div className="text-white font-medium">{formatMarketCap(sector.marketCap)}</div>
                    </div>
                    <div>
                      <div className="text-gray-400">Stocks</div>
                      <div className="text-white">{sector.stocks}</div>
                    </div>
                    <div>
                      <div className="text-gray-400">Avg P/E</div>
                      <div className="text-white">{sector.peRatio.toFixed(1)}</div>
                    </div>
                    <div>
                      <div className="text-gray-400">Dividend Yield</div>
                      <div className="text-white">{sector.dividend.toFixed(2)}%</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
