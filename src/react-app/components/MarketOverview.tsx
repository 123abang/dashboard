import { GlobalData } from '@/shared/types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

interface MarketOverviewProps {
  data: GlobalData;
  loading?: boolean;
}

export default function MarketOverview({ data, loading = false }: MarketOverviewProps) {
  if (loading) {
    return (
      <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-xl p-6">
        <div className="h-6 bg-gray-700 rounded animate-pulse w-40 mb-6"></div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="h-64 bg-gray-800/30 rounded animate-pulse"></div>
          <div className="h-64 bg-gray-800/30 rounded animate-pulse"></div>
        </div>
      </div>
    );
  }

  // Format market cap data for visualization
  const marketCapData = Object.entries(data.market_cap_percentage)
    .slice(0, 8)
    .map(([currency, percentage]) => ({
      name: currency.toUpperCase(),
      value: percentage,
      percentage: percentage.toFixed(1),
    }));

  // Top currencies by volume
  const volumeData = Object.entries(data.total_volume)
    .slice(0, 6)
    .map(([currency, volume]) => ({
      name: currency.toUpperCase(),
      volume: volume / 1e9, // Convert to billions
    }));

  const COLORS = [
    '#F59E0B', '#EF4444', '#10B981', '#3B82F6', 
    '#8B5CF6', '#EC4899', '#F97316', '#84CC16'
  ];

  const formatNumber = (num: number) => {
    if (num >= 1e12) return `$${(num / 1e12).toFixed(2)}T`;
    if (num >= 1e9) return `$${(num / 1e9).toFixed(2)}B`;
    if (num >= 1e6) return `$${(num / 1e6).toFixed(2)}M`;
    return `$${num.toLocaleString()}`;
  };

  return (
    <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-xl p-6">
      <h3 className="text-lg font-bold text-white mb-6">Market Overview</h3>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Market Cap Distribution */}
        <div>
          <h4 className="text-md font-semibold text-white mb-4">Market Cap Distribution</h4>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={marketCapData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {marketCapData.map((_, index) => (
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
                  formatter={(value: number) => [`${value.toFixed(1)}%`, 'Market Share']}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          
          {/* Legend */}
          <div className="grid grid-cols-2 gap-2 mt-4">
            {marketCapData.map((entry, index) => (
              <div key={entry.name} className="flex items-center space-x-2">
                <div 
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: COLORS[index % COLORS.length] }}
                ></div>
                <span className="text-sm text-gray-300">
                  {entry.name}: {entry.percentage}%
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Volume by Currency */}
        <div>
          <h4 className="text-md font-semibold text-white mb-4">24h Volume by Currency</h4>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={volumeData}>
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
                  tickFormatter={(value) => `$${value.toFixed(0)}B`}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1F2937',
                    border: '1px solid #374151',
                    borderRadius: '8px',
                    color: '#F3F4F6'
                  }}
                  formatter={(value: number) => [`$${value.toFixed(2)}B`, 'Volume']}
                />
                <Bar dataKey="volume" fill="#3B82F6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Market Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-6 pt-6 border-t border-gray-800">
        <div className="text-center">
          <div className="text-2xl font-bold text-white">
            {data.active_cryptocurrencies.toLocaleString()}
          </div>
          <div className="text-sm text-gray-400">Active Coins</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-white">
            {data.markets.toLocaleString()}
          </div>
          <div className="text-sm text-gray-400">Markets</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-white">
            {formatNumber(data.total_market_cap.usd)}
          </div>
          <div className="text-sm text-gray-400">Total Market Cap</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-white">
            {formatNumber(data.total_volume.usd)}
          </div>
          <div className="text-sm text-gray-400">24h Volume</div>
        </div>
      </div>
    </div>
  );
}
