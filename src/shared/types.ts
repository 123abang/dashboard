import z from "zod";

// Crypto data types
export const CryptoCurrencySchema = z.object({
  id: z.string(),
  symbol: z.string(),
  name: z.string(),
  image: z.string(),
  current_price: z.number(),
  market_cap: z.number(),
  market_cap_rank: z.number(),
  fully_diluted_valuation: z.number().nullable(),
  total_volume: z.number(),
  high_24h: z.number(),
  low_24h: z.number(),
  price_change_24h: z.number(),
  price_change_percentage_24h: z.number(),
  market_cap_change_24h: z.number(),
  market_cap_change_percentage_24h: z.number(),
  circulating_supply: z.number(),
  total_supply: z.number().nullable(),
  max_supply: z.number().nullable(),
  ath: z.number(),
  ath_change_percentage: z.number(),
  ath_date: z.string(),
  atl: z.number(),
  atl_change_percentage: z.number(),
  atl_date: z.string(),
  last_updated: z.string(),
});

export type CryptoCurrency = z.infer<typeof CryptoCurrencySchema>;

export const GlobalDataSchema = z.object({
  active_cryptocurrencies: z.number(),
  upcoming_icos: z.number(),
  ongoing_icos: z.number(),
  ended_icos: z.number(),
  markets: z.number(),
  total_market_cap: z.record(z.number()),
  total_volume: z.record(z.number()),
  market_cap_percentage: z.record(z.number()),
  market_cap_change_percentage_24h_usd: z.number(),
  updated_at: z.number(),
});

export type GlobalData = z.infer<typeof GlobalDataSchema>;

export const TrendingCoinSchema = z.object({
  id: z.string(),
  coin_id: z.number(),
  name: z.string(),
  symbol: z.string(),
  market_cap_rank: z.number(),
  thumb: z.string(),
  small: z.string(),
  large: z.string(),
  slug: z.string(),
  price_btc: z.number(),
  score: z.number(),
});

export type TrendingCoin = z.infer<typeof TrendingCoinSchema>;

export const PriceHistorySchema = z.object({
  prices: z.array(z.tuple([z.number(), z.number()])),
  market_caps: z.array(z.tuple([z.number(), z.number()])),
  total_volumes: z.array(z.tuple([z.number(), z.number()])),
});

export type PriceHistory = z.infer<typeof PriceHistorySchema>;
