import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useState, useEffect } from 'react';

interface MarketChartProps {
  loading?: boolean;
}

export default function MarketChart({ loading = false }: MarketChartProps) {
  const [chartData, setChartData] = useState<any[]>([]);

  useEffect(() => {
    // Generate mock S&P 500 data for the last 30 days
    const generateMockData = () => {
      const data = [];
      let basePrice = 4500;
      
      for (let i = 29; i >= 0; i--) {
        const date = new Date();
        date.setDate(date.getDate() - i);
        
        // Add some realistic price movement
        const change = (Math.random() - 0.5) * 50;
        basePrice += change;
        
        data.push({
          date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
          timestamp: date.getTime(),
          price: basePrice,
          volume: Math.floor(Math.random() * 1000000000) + 2000000000
        });
      }
      
      return data;
    };

    setChartData(generateMockData());
  }, []);

  if (loading) {
    return (
      <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-xl p-6">
        <div className="h-4 bg-gray-700 rounded animate-pulse w-32 mb-4"></div>
        <div className="h-64 bg-gray-800/30 rounded animate-pulse"></div>
      </div>
    );
  }

  const firstPrice = chartData[0]?.price || 0;
  const lastPrice = chartData[chartData.length - 1]?.price || 0;
  const priceChange = ((lastPrice - firstPrice) / firstPrice) * 100;
  const isPositive = priceChange >= 0;

  return (
    <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-xl p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-bold text-white">S&P 500 Index</h3>
          <div className={`text-sm ${isPositive ? 'text-green-400' : 'text-red-400'}`}>
            {isPositive ? '+' : ''}{priceChange.toFixed(2)}% (30 days)
          </div>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-white">
            {lastPrice.toFixed(2)}
          </div>
          <div className="text-sm text-gray-400">Current Level</div>
        </div>
      </div>

      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData}>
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
              domain={['dataMin', 'dataMax']}
              tickFormatter={(value) => value.toFixed(0)}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#1F2937',
                border: '1px solid #374151',
                borderRadius: '8px',
                color: '#F3F4F6'
              }}
              formatter={(value: number) => [value.toFixed(2), 'S&P 500']}
              labelStyle={{ color: '#9CA3AF' }}
            />
            <Line
              type="monotone"
              dataKey="price"
              stroke={isPositive ? '#10B981' : '#EF4444'}
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 4, fill: isPositive ? '#10B981' : '#EF4444' }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-3 gap-4 mt-6 pt-4 border-t border-gray-800">
        <div className="text-center">
          <div className="text-lg font-bold text-white">
            {Math.max(...chartData.map(d => d.price)).toFixed(0)}
          </div>
          <div className="text-sm text-gray-400">30D High</div>
        </div>
        <div className="text-center">
          <div className="text-lg font-bold text-white">
            {Math.min(...chartData.map(d => d.price)).toFixed(0)}
          </div>
          <div className="text-sm text-gray-400">30D Low</div>
        </div>
        <div className="text-center">
          <div className="text-lg font-bold text-white">
            {(chartData.reduce((sum, d) => sum + d.volume, 0) / chartData.length / 1e9).toFixed(1)}B
          </div>
          <div className="text-sm text-gray-400">Avg Volume</div>
        </div>
      </div>
    </div>
  );
}
