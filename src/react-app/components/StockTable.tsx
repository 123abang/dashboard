import { Stock } from '@/react-app/hooks/useStockData';
import { TrendingUp, TrendingDown, Star } from 'lucide-react';

interface StockTableProps {
  stocks: Stock[];
  loading?: boolean;
}

export default function StockTable({ stocks, loading = false }: StockTableProps) {
  const formatPrice = (price: number) => `$${price.toFixed(2)}`;
  const formatVolume = (volume: number) => {
    if (volume >= 1e9) return `${(volume / 1e9).toFixed(1)}B`;
    if (volume >= 1e6) return `${(volume / 1e6).toFixed(1)}M`;
    if (volume >= 1e3) return `${(volume / 1e3).toFixed(1)}K`;
    return volume.toString();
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
          <h2 className="text-xl font-bold text-white mb-4">Top Stocks</h2>
          <div className="space-y-4">
            {Array.from({ length: 10 }).map((_, i) => (
              <div key={i} className="flex items-center space-x-4 p-4 bg-gray-800/30 rounded-lg animate-pulse">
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
        <h2 className="text-xl font-bold text-white mb-4">Top Stocks</h2>
        
        {/* Desktop Table */}
        <div className="hidden lg:block overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-800">
                <th className="text-left py-3 px-2 text-gray-400 font-medium">Symbol</th>
                <th className="text-left py-3 px-2 text-gray-400 font-medium">Company</th>
                <th className="text-right py-3 px-2 text-gray-400 font-medium">Price</th>
                <th className="text-right py-3 px-2 text-gray-400 font-medium">Change</th>
                <th className="text-right py-3 px-2 text-gray-400 font-medium">Volume</th>
                <th className="text-right py-3 px-2 text-gray-400 font-medium">Market Cap</th>
                <th className="text-right py-3 px-2 text-gray-400 font-medium">P/E</th>
                <th className="text-left py-3 px-2 text-gray-400 font-medium">Sector</th>
              </tr>
            </thead>
            <tbody>
              {stocks.map((stock) => (
                <tr key={stock.symbol} className="border-b border-gray-800/50 hover:bg-gray-800/30 transition-colors">
                  <td className="py-4 px-2">
                    <div className="flex items-center space-x-2">
                      <Star className="w-4 h-4 text-gray-500 hover:text-yellow-400 cursor-pointer transition-colors" />
                      <span className="text-blue-400 font-semibold">{stock.symbol}</span>
                    </div>
                  </td>
                  <td className="py-4 px-2">
                    <div className="text-white font-medium">{stock.name}</div>
                  </td>
                  <td className="py-4 px-2 text-right text-white font-medium">
                    {formatPrice(stock.price)}
                  </td>
                  <td className="py-4 px-2 text-right">
                    <div className={`flex items-center justify-end ${
                      stock.changePercent >= 0 ? 'text-green-400' : 'text-red-400'
                    }`}>
                      {stock.changePercent >= 0 ? (
                        <TrendingUp className="w-4 h-4 mr-1" />
                      ) : (
                        <TrendingDown className="w-4 h-4 mr-1" />
                      )}
                      <div>
                        <div>{Math.abs(stock.changePercent).toFixed(2)}%</div>
                        <div className="text-xs">{formatPrice(Math.abs(stock.change))}</div>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-2 text-right text-gray-400">
                    {formatVolume(stock.volume)}
                  </td>
                  <td className="py-4 px-2 text-right text-white">
                    {formatMarketCap(stock.marketCap)}
                  </td>
                  <td className="py-4 px-2 text-right text-gray-400">
                    {stock.pe.toFixed(1)}
                  </td>
                  <td className="py-4 px-2">
                    <span className="px-2 py-1 bg-gray-800 text-gray-300 text-xs rounded-full">
                      {stock.sector}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Cards */}
        <div className="lg:hidden space-y-3">
          {stocks.map((stock) => (
            <div key={stock.symbol} className="bg-gray-800/30 rounded-lg p-4 hover:bg-gray-800/50 transition-colors">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <span className="text-blue-400 font-bold">{stock.symbol}</span>
                  <div>
                    <div className="text-white font-medium text-sm">{stock.name}</div>
                    <span className="px-2 py-1 bg-gray-800 text-gray-300 text-xs rounded-full">
                      {stock.sector}
                    </span>
                  </div>
                </div>
                <Star className="w-4 h-4 text-gray-500 hover:text-yellow-400 cursor-pointer transition-colors" />
              </div>
              
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <div className="text-gray-400">Price</div>
                  <div className="text-white font-medium">{formatPrice(stock.price)}</div>
                </div>
                <div>
                  <div className="text-gray-400">Change</div>
                  <div className={`flex items-center ${
                    stock.changePercent >= 0 ? 'text-green-400' : 'text-red-400'
                  }`}>
                    {stock.changePercent >= 0 ? (
                      <TrendingUp className="w-3 h-3 mr-1" />
                    ) : (
                      <TrendingDown className="w-3 h-3 mr-1" />
                    )}
                    {Math.abs(stock.changePercent).toFixed(2)}%
                  </div>
                </div>
                <div>
                  <div className="text-gray-400">Market Cap</div>
                  <div className="text-white">{formatMarketCap(stock.marketCap)}</div>
                </div>
                <div>
                  <div className="text-gray-400">P/E Ratio</div>
                  <div className="text-white">{stock.pe.toFixed(1)}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
