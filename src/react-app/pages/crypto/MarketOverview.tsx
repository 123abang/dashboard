import { useCryptoList, useGlobalData, useTrendingCoins } from '@/react-app/hooks/useCryptoData';
import Header from '@/react-app/components/Header';
import KPICard from '@/react-app/components/KPICard';
import MarketOverview from '@/react-app/components/MarketOverview';
import TrendingCoins from '@/react-app/components/TrendingCoins';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';

export default function CryptoMarketOverview() {
  const { data: cryptoList, isLoading: cryptoLoading } = useCryptoList(100);
  const { data: globalData, isLoading: globalLoading } = useGlobalData();
  const { data: trendingCoins, isLoading: trendingLoading } = useTrendingCoins();

  const formatNumber = (num: number) => {
    if (num >= 1e12) return (num / 1e12).toFixed(2) + 'T';
    if (num >= 1e9) return (num / 1e9).toFixed(2) + 'B';
    if (num >= 1e6) return (num / 1e6).toFixed(2) + 'M';
    return num.toLocaleString();
  };

  // Prepare data for price range distribution
  const priceRangeData = cryptoList ? [
    { range: '$0 - $1', count: cryptoList.filter(coin => coin.current_price < 1).length },
    { range: '$1 - $10', count: cryptoList.filter(coin => coin.current_price >= 1 && coin.current_price < 10).length },
    { range: '$10 - $100', count: cryptoList.filter(coin => coin.current_price >= 10 && coin.current_price < 100).length },
    { range: '$100 - $1K', count: cryptoList.filter(coin => coin.current_price >= 100 && coin.current_price < 1000).length },
    { range: '$1K+', count: cryptoList.filter(coin => coin.current_price >= 1000).length },
  ] : [];

  // Top performers by market cap
  const topPerformers = cryptoList?.slice(0, 10).map(coin => ({
    name: coin.symbol.toUpperCase(),
    marketCap: coin.market_cap / 1e9,
    change: coin.price_change_percentage_24h
  })) || [];

  const COLORS = ['#F59E0B', '#EF4444', '#10B981', '#3B82F6', '#8B5CF6'];

  return (
    <div className="min-h-screen">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Crypto Market Overview</h1>
          <p className="text-gray-400">Comprehensive analysis of the cryptocurrency market</p>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <KPICard
            title="Total Market Cap"
            value={formatNumber(globalData?.total_market_cap?.usd || 0)}
            prefix="$"
            change={globalData?.market_cap_change_percentage_24h_usd}
            loading={globalLoading}
          />
          <KPICard
            title="24h Volume"
            value={formatNumber(globalData?.total_volume?.usd || 0)}
            prefix="$"
            loading={globalLoading}
          />
          <KPICard
            title="DeFi Dominance"
            value="8.2"
            suffix="%"
            change={2.1}
            loading={globalLoading}
          />
          <KPICard
            title="Fear & Greed Index"
            value="76"
            suffix="/100"
            change={5.2}
            loading={globalLoading}
          />
        </div>

        {/* Main Market Overview */}
        <div className="mb-8">
          {globalData ? (
            <MarketOverview data={globalData} loading={globalLoading} />
          ) : (
            <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-xl p-6">
              <div className="h-6 bg-gray-700 rounded animate-pulse w-40 mb-6"></div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="h-64 bg-gray-800/30 rounded animate-pulse"></div>
                <div className="h-64 bg-gray-800/30 rounded animate-pulse"></div>
              </div>
            </div>
          )}
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Price Range Distribution */}
          <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-xl p-6">
            <h3 className="text-lg font-bold text-white mb-6">Price Range Distribution</h3>
            {cryptoLoading ? (
              <div className="h-64 bg-gray-800/30 rounded animate-pulse"></div>
            ) : (
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={priceRangeData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={2}
                      dataKey="count"
                    >
                      {priceRangeData.map((_, index) => (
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
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>

          {/* Top Performers by Market Cap */}
          <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-xl p-6">
            <h3 className="text-lg font-bold text-white mb-6">Top 10 by Market Cap</h3>
            {cryptoLoading ? (
              <div className="h-64 bg-gray-800/30 rounded animate-pulse"></div>
            ) : (
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={topPerformers}>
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
                      formatter={(value: number) => [`$${value.toFixed(2)}B`, 'Market Cap']}
                    />
                    <Bar dataKey="marketCap" fill="#3B82F6" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>
        </div>

        {/* Bottom Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Market Statistics */}
          <div className="lg:col-span-2 bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-xl p-6">
            <h3 className="text-lg font-bold text-white mb-6">Market Statistics</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-green-400">
                  {cryptoList?.filter(coin => coin.price_change_percentage_24h > 0).length || 0}
                </div>
                <div className="text-sm text-gray-400">Gainers (24h)</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-red-400">
                  {cryptoList?.filter(coin => coin.price_change_percentage_24h < 0).length || 0}
                </div>
                <div className="text-sm text-gray-400">Losers (24h)</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-400">
                  {cryptoList?.filter(coin => coin.current_price > 1000).length || 0}
                </div>
                <div className="text-sm text-gray-400">High Value</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-400">
                  {cryptoList?.filter(coin => coin.total_volume > 1e9).length || 0}
                </div>
                <div className="text-sm text-gray-400">High Volume</div>
              </div>
            </div>
          </div>

          {/* Trending Coins */}
          <div>
            <TrendingCoins
              coins={trendingCoins || []}
              loading={trendingLoading}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
