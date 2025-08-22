import { useCryptoList, useGlobalData, useTrendingCoins, usePriceHistory } from '@/react-app/hooks/useCryptoData';
import Header from '@/react-app/components/Header';
import KPICard from '@/react-app/components/KPICard';
import CryptoTable from '@/react-app/components/CryptoTable';
import TrendingCoins from '@/react-app/components/TrendingCoins';
import MarketOverview from '@/react-app/components/MarketOverview';
import PriceChart from '@/react-app/components/PriceChart';

export default function Home() {
  const { data: cryptoList, isLoading: cryptoLoading } = useCryptoList(50);
  const { data: globalData, isLoading: globalLoading } = useGlobalData();
  const { data: trendingCoins, isLoading: trendingLoading } = useTrendingCoins();
  const { data: bitcoinHistory, isLoading: chartLoading } = usePriceHistory('bitcoin', 7);

  // Calculate KPIs from data
  const totalMarketCap = globalData?.total_market_cap?.usd || 0;
  const totalVolume = globalData?.total_volume?.usd || 0;
  const marketCapChange = globalData?.market_cap_change_percentage_24h_usd || 0;
  const dominance = globalData?.market_cap_percentage?.btc || 0;

  const formatNumber = (num: number) => {
    if (num >= 1e12) return (num / 1e12).toFixed(2) + 'T';
    if (num >= 1e9) return (num / 1e9).toFixed(2) + 'B';
    if (num >= 1e6) return (num / 1e6).toFixed(2) + 'M';
    return num.toLocaleString();
  };

  return (
    <div className="min-h-screen">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <KPICard
            title="Total Market Cap"
            value={formatNumber(totalMarketCap)}
            prefix="$"
            change={marketCapChange}
            loading={globalLoading}
          />
          <KPICard
            title="24h Volume"
            value={formatNumber(totalVolume)}
            prefix="$"
            loading={globalLoading}
          />
          <KPICard
            title="Bitcoin Dominance"
            value={dominance.toFixed(1)}
            suffix="%"
            loading={globalLoading}
          />
          <KPICard
            title="Active Cryptos"
            value={globalData?.active_cryptocurrencies || 0}
            loading={globalLoading}
          />
        </div>

        {/* Charts and Overview Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Bitcoin Price Chart - spans 2 columns on large screens */}
          <div className="lg:col-span-2">
            {bitcoinHistory ? (
              <PriceChart
                data={bitcoinHistory}
                coinName="Bitcoin"
                loading={chartLoading}
              />
            ) : (
              <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-xl p-6">
                <div className="h-4 bg-gray-700 rounded animate-pulse w-32 mb-4"></div>
                <div className="h-64 bg-gray-800/30 rounded animate-pulse"></div>
              </div>
            )}
          </div>

          {/* Trending Coins */}
          <div>
            <TrendingCoins
              coins={trendingCoins || []}
              loading={trendingLoading}
            />
          </div>
        </div>

        {/* Market Overview */}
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

        {/* Crypto Table */}
        <div>
          <CryptoTable
            coins={cryptoList || []}
            loading={cryptoLoading}
          />
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900/80 backdrop-blur-sm border-t border-gray-800 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="text-gray-400 text-sm">
              © 2025 CryptoVault. Real-time cryptocurrency data and analytics.
            </div>
            <div className="flex items-center space-x-4 mt-4 md:mt-0">
              <span className="text-xs text-gray-500">Powered by CoinGecko API</span>
              <div className="flex items-center space-x-1">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-xs text-gray-400">Live Data</span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
