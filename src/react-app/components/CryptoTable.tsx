import { CryptoCurrency } from '@/shared/types';
import { TrendingUp, TrendingDown, Star } from 'lucide-react';

interface CryptoTableProps {
  coins: CryptoCurrency[];
  loading?: boolean;
}

export default function CryptoTable({ coins, loading = false }: CryptoTableProps) {
  const formatPrice = (price: number) => {
    if (price < 0.01) return `$${price.toFixed(6)}`;
    if (price < 1) return `$${price.toFixed(4)}`;
    return `$${price.toFixed(2)}`;
  };

  const formatMarketCap = (marketCap: number) => {
    if (marketCap >= 1e12) return `$${(marketCap / 1e12).toFixed(2)}T`;
    if (marketCap >= 1e9) return `$${(marketCap / 1e9).toFixed(2)}B`;
    if (marketCap >= 1e6) return `$${(marketCap / 1e6).toFixed(2)}M`;
    return `$${marketCap.toLocaleString()}`;
  };

  if (loading) {
    return (
      <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-xl overflow-hidden">
        <div className="p-6">
          <h2 className="text-xl font-bold text-white mb-4">Top Cryptocurrencies</h2>
          <div className="space-y-4">
            {Array.from({ length: 10 }).map((_, i) => (
              <div key={i} className="flex items-center space-x-4 p-4 bg-gray-800/30 rounded-lg animate-pulse">
                <div className="w-8 h-8 bg-gray-700 rounded-full"></div>
                <div className="flex-1 space-y-2">
                  <div className="h-4 bg-gray-700 rounded w-24"></div>
                  <div className="h-4 bg-gray-700 rounded w-16"></div>
                </div>
                <div className="space-y-2">
                  <div className="h-4 bg-gray-700 rounded w-20"></div>
                  <div className="h-4 bg-gray-700 rounded w-16"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-xl overflow-hidden">
      <div className="p-6">
        <h2 className="text-xl font-bold text-white mb-4">Top Cryptocurrencies</h2>
        
        {/* Desktop Table */}
        <div className="hidden lg:block overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-800">
                <th className="text-left py-3 px-2 text-gray-400 font-medium">#</th>
                <th className="text-left py-3 px-2 text-gray-400 font-medium">Coin</th>
                <th className="text-right py-3 px-2 text-gray-400 font-medium">Price</th>
                <th className="text-right py-3 px-2 text-gray-400 font-medium">24h %</th>
                <th className="text-right py-3 px-2 text-gray-400 font-medium">Market Cap</th>
                <th className="text-right py-3 px-2 text-gray-400 font-medium">Volume</th>
              </tr>
            </thead>
            <tbody>
              {coins.map((coin) => (
                <tr key={coin.id} className="border-b border-gray-800/50 hover:bg-gray-800/30 transition-colors">
                  <td className="py-4 px-2">
                    <div className="flex items-center space-x-2">
                      <Star className="w-4 h-4 text-gray-500 hover:text-yellow-400 cursor-pointer transition-colors" />
                      <span className="text-gray-400 text-sm">{coin.market_cap_rank}</span>
                    </div>
                  </td>
                  <td className="py-4 px-2">
                    <div className="flex items-center space-x-3">
                      <img src={coin.image} alt={coin.name} className="w-8 h-8 rounded-full" />
                      <div>
                        <div className="text-white font-medium">{coin.name}</div>
                        <div className="text-gray-400 text-sm uppercase">{coin.symbol}</div>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-2 text-right text-white font-medium">
                    {formatPrice(coin.current_price)}
                  </td>
                  <td className="py-4 px-2 text-right">
                    <div className={`flex items-center justify-end ${
                      coin.price_change_percentage_24h >= 0 ? 'text-green-400' : 'text-red-400'
                    }`}>
                      {coin.price_change_percentage_24h >= 0 ? (
                        <TrendingUp className="w-4 h-4 mr-1" />
                      ) : (
                        <TrendingDown className="w-4 h-4 mr-1" />
                      )}
                      {Math.abs(coin.price_change_percentage_24h).toFixed(2)}%
                    </div>
                  </td>
                  <td className="py-4 px-2 text-right text-white">
                    {formatMarketCap(coin.market_cap)}
                  </td>
                  <td className="py-4 px-2 text-right text-gray-400">
                    {formatMarketCap(coin.total_volume)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Cards */}
        <div className="lg:hidden space-y-3">
          {coins.map((coin) => (
            <div key={coin.id} className="bg-gray-800/30 rounded-lg p-4 hover:bg-gray-800/50 transition-colors">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <span className="text-gray-400 text-sm">#{coin.market_cap_rank}</span>
                  <img src={coin.image} alt={coin.name} className="w-8 h-8 rounded-full" />
                  <div>
                    <div className="text-white font-medium">{coin.name}</div>
                    <div className="text-gray-400 text-sm uppercase">{coin.symbol}</div>
                  </div>
                </div>
                <Star className="w-4 h-4 text-gray-500 hover:text-yellow-400 cursor-pointer transition-colors" />
              </div>
              
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <div className="text-gray-400">Price</div>
                  <div className="text-white font-medium">{formatPrice(coin.current_price)}</div>
                </div>
                <div>
                  <div className="text-gray-400">24h Change</div>
                  <div className={`flex items-center ${
                    coin.price_change_percentage_24h >= 0 ? 'text-green-400' : 'text-red-400'
                  }`}>
                    {coin.price_change_percentage_24h >= 0 ? (
                      <TrendingUp className="w-3 h-3 mr-1" />
                    ) : (
                      <TrendingDown className="w-3 h-3 mr-1" />
                    )}
                    {Math.abs(coin.price_change_percentage_24h).toFixed(2)}%
                  </div>
                </div>
                <div>
                  <div className="text-gray-400">Market Cap</div>
                  <div className="text-white">{formatMarketCap(coin.market_cap)}</div>
                </div>
                <div>
                  <div className="text-gray-400">Volume</div>
                  <div className="text-white">{formatMarketCap(coin.total_volume)}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
