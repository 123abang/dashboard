import { TrendingCoin } from '@/shared/types';
import { TrendingUp, Flame } from 'lucide-react';

interface TrendingCoinsProps {
  coins: TrendingCoin[];
  loading?: boolean;
}

export default function TrendingCoins({ coins, loading = false }: TrendingCoinsProps) {
  if (loading) {
    return (
      <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-xl p-6">
        <div className="flex items-center space-x-2 mb-4">
          <div className="w-5 h-5 bg-gray-700 rounded animate-pulse"></div>
          <div className="h-6 bg-gray-700 rounded animate-pulse w-32"></div>
        </div>
        <div className="space-y-3">
          {Array.from({ length: 7 }).map((_, i) => (
            <div key={i} className="flex items-center space-x-3 p-3 bg-gray-800/30 rounded-lg animate-pulse">
              <div className="w-8 h-8 bg-gray-700 rounded-full"></div>
              <div className="flex-1 space-y-2">
                <div className="h-4 bg-gray-700 rounded w-24"></div>
                <div className="h-3 bg-gray-700 rounded w-16"></div>
              </div>
              <div className="h-4 bg-gray-700 rounded w-8"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-xl p-6 hover:bg-gray-900/70 transition-all duration-300">
      <div className="flex items-center space-x-2 mb-6">
        <Flame className="w-5 h-5 text-orange-400" />
        <h3 className="text-lg font-bold text-white">Trending</h3>
        <TrendingUp className="w-4 h-4 text-green-400" />
      </div>

      <div className="space-y-3">
        {coins.slice(0, 7).map((coin, index) => (
          <div
            key={coin.id}
            className="flex items-center space-x-3 p-3 bg-gray-800/30 rounded-lg hover:bg-gray-800/50 transition-colors cursor-pointer"
          >
            <div className="flex items-center space-x-3 flex-1">
              <span className="text-gray-400 text-sm font-medium w-4">
                {index + 1}
              </span>
              <img
                src={coin.small}
                alt={coin.name}
                className="w-8 h-8 rounded-full"
              />
              <div className="flex-1 min-w-0">
                <div className="text-white font-medium truncate">
                  {coin.name}
                </div>
                <div className="text-gray-400 text-sm uppercase">
                  {coin.symbol}
                </div>
              </div>
            </div>
            
            <div className="text-right">
              <div className="text-gray-400 text-sm">
                #{coin.market_cap_rank}
              </div>
              <div className="flex items-center text-xs text-orange-400">
                <Flame className="w-3 h-3 mr-1" />
                {Math.round(coin.score)}
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-4 pt-4 border-t border-gray-800">
        <p className="text-xs text-gray-500 text-center">
          Trending coins based on search activity
        </p>
      </div>
    </div>
  );
}
