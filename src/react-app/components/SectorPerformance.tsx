import { Sector } from '@/react-app/hooks/useStockData';
import { TrendingUp, TrendingDown, Building2 } from 'lucide-react';

interface SectorPerformanceProps {
  sectors: Sector[];
  loading?: boolean;
}

export default function SectorPerformance({ sectors, loading = false }: SectorPerformanceProps) {
  const formatMarketCap = (marketCap: number) => {
    if (marketCap >= 1e12) return `$${(marketCap / 1e12).toFixed(1)}T`;
    if (marketCap >= 1e9) return `$${(marketCap / 1e9).toFixed(1)}B`;
    return `$${(marketCap / 1e6).toFixed(1)}M`;
  };

  if (loading) {
    return (
      <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-xl p-6">
        <div className="flex items-center space-x-2 mb-4">
          <div className="w-5 h-5 bg-gray-700 rounded animate-pulse"></div>
          <div className="h-6 bg-gray-700 rounded animate-pulse w-32"></div>
        </div>
        <div className="space-y-3">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="flex items-center justify-between p-3 bg-gray-800/30 rounded-lg animate-pulse">
              <div className="flex-1 space-y-2">
                <div className="h-4 bg-gray-700 rounded w-24"></div>
                <div className="h-3 bg-gray-700 rounded w-16"></div>
              </div>
              <div className="h-4 bg-gray-700 rounded w-12"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  const sortedSectors = [...sectors].sort((a, b) => b.change - a.change);

  return (
    <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-xl p-6 hover:bg-gray-900/70 transition-all duration-300">
      <div className="flex items-center space-x-2 mb-6">
        <Building2 className="w-5 h-5 text-blue-400" />
        <h3 className="text-lg font-bold text-white">Sector Performance</h3>
      </div>

      <div className="space-y-3">
        {sortedSectors.map((sector) => (
          <div
            key={sector.name}
            className="flex items-center justify-between p-3 bg-gray-800/30 rounded-lg hover:bg-gray-800/50 transition-colors"
          >
            <div className="flex-1">
              <div className="text-white font-medium">{sector.name}</div>
              <div className="text-gray-400 text-sm">
                {sector.stocks} stocks • {formatMarketCap(sector.marketCap)}
              </div>
            </div>
            
            <div className="text-right">
              <div className={`flex items-center ${
                sector.change >= 0 ? 'text-green-400' : 'text-red-400'
              }`}>
                {sector.change >= 0 ? (
                  <TrendingUp className="w-4 h-4 mr-1" />
                ) : (
                  <TrendingDown className="w-4 h-4 mr-1" />
                )}
                <span className="font-medium">
                  {sector.change >= 0 ? '+' : ''}{sector.change.toFixed(1)}%
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-4 pt-4 border-t border-gray-800">
        <p className="text-xs text-gray-500 text-center">
          Performance based on market cap weighted averages
        </p>
      </div>
    </div>
  );
}
