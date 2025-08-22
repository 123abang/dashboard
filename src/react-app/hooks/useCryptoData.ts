import { useQuery } from '@tanstack/react-query';
import { CryptoCurrency, GlobalData, TrendingCoin, PriceHistory } from '@/shared/types';

const COINGECKO_API = 'https://api.coingecko.com/api/v3';

// Fetch top cryptocurrencies
export function useCryptoList(limit = 50) {
  return useQuery({
    queryKey: ['crypto-list', limit],
    queryFn: async (): Promise<CryptoCurrency[]> => {
      const response = await fetch(
        `${COINGECKO_API}/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=${limit}&page=1&sparkline=false&locale=en`
      );
      if (!response.ok) throw new Error('Failed to fetch crypto data');
      return response.json();
    },
    refetchInterval: 30000, // Refetch every 30 seconds
    staleTime: 10000, // Consider data stale after 10 seconds
  });
}

// Fetch global market data
export function useGlobalData() {
  return useQuery({
    queryKey: ['global-data'],
    queryFn: async (): Promise<GlobalData> => {
      const response = await fetch(`${COINGECKO_API}/global`);
      if (!response.ok) throw new Error('Failed to fetch global data');
      const data = await response.json();
      return data.data;
    },
    refetchInterval: 60000, // Refetch every minute
    staleTime: 30000,
  });
}

// Fetch trending coins
export function useTrendingCoins() {
  return useQuery({
    queryKey: ['trending-coins'],
    queryFn: async (): Promise<TrendingCoin[]> => {
      const response = await fetch(`${COINGECKO_API}/search/trending`);
      if (!response.ok) throw new Error('Failed to fetch trending data');
      const data = await response.json();
      return data.coins.map((item: any) => item.item);
    },
    refetchInterval: 300000, // Refetch every 5 minutes
    staleTime: 120000,
  });
}

// Fetch price history for charts
export function usePriceHistory(coinId: string, days = 7) {
  return useQuery({
    queryKey: ['price-history', coinId, days],
    queryFn: async (): Promise<PriceHistory> => {
      const response = await fetch(
        `${COINGECKO_API}/coins/${coinId}/market_chart?vs_currency=usd&days=${days}`
      );
      if (!response.ok) throw new Error('Failed to fetch price history');
      return response.json();
    },
    refetchInterval: 60000,
    staleTime: 30000,
    enabled: !!coinId,
  });
}

// Fetch single coin data
export function useCoinData(coinId: string) {
  return useQuery({
    queryKey: ['coin-data', coinId],
    queryFn: async (): Promise<CryptoCurrency> => {
      const response = await fetch(
        `${COINGECKO_API}/coins/markets?vs_currency=usd&ids=${coinId}&order=market_cap_desc&per_page=1&page=1&sparkline=false&locale=en`
      );
      if (!response.ok) throw new Error('Failed to fetch coin data');
      const data = await response.json();
      return data[0];
    },
    refetchInterval: 30000,
    staleTime: 10000,
    enabled: !!coinId,
  });
}
