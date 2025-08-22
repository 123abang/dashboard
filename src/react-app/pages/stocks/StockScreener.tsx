import { useState, useMemo } from 'react';
import { useStockData } from '@/react-app/hooks/useStockData';
import Header from '@/react-app/components/Header';
import { Search, Filter, TrendingUp, TrendingDown, Star, SlidersHorizontal } from 'lucide-react';

interface FilterCriteria {
  marketCap: { min: number; max: number };
  price: { min: number; max: number };
  change: { min: number; max: number };
  volume: { min: number; max: number };
  pe: { min: number; max: number };
  sector: string;
}

export default function StockScreener() {
  const { data: stockData, isLoading } = useStockData();
  const [searchTerm, setSearchTerm] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState<FilterCriteria>({
    marketCap: { min: 0, max: 5000000000000 },
    price: { min: 0, max: 1000 },
    change: { min: -50, max: 50 },
    volume: { min: 0, max: 1000000000 },
    pe: { min: 0, max: 100 },
    sector: ''
  });

  const sectors = ['Technology', 'Healthcare', 'Finance', 'Consumer', 'Energy', 'Industrial', 'Materials', 'Utilities'];

  const filteredStocks = useMemo(() => {
    if (!stockData) return [];

    return stockData.filter(stock => {
      // Search filter
      const matchesSearch = stock.symbol.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           stock.name.toLowerCase().includes(searchTerm.toLowerCase());

      // Market cap filter
      const matchesMarketCap = stock.marketCap >= filters.marketCap.min && 
                              stock.marketCap <= filters.marketCap.max;

      // Price filter
      const matchesPrice = stock.price >= filters.price.min && stock.price <= filters.price.max;

      // Change filter
      const matchesChange = stock.changePercent >= filters.change.min && 
                           stock.changePercent <= filters.change.max;

      // Volume filter
      const matchesVolume = stock.volume >= filters.volume.min && stock.volume <= filters.volume.max;

      // P/E filter
      const matchesPE = stock.pe >= filters.pe.min && stock.pe <= filters.pe.max;

      // Sector filter
      const matchesSector = !filters.sector || stock.sector === filters.sector;

      return matchesSearch && matchesMarketCap && matchesPrice && 
             matchesChange && matchesVolume && matchesPE && matchesSector;
    });
  }, [stockData, searchTerm, filters]);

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

  const updateFilter = (category: keyof FilterCriteria, field: string, value: number | string) => {
    setFilters(prev => ({
      ...prev,
      [category]: category === 'sector' ? value : {
        ...prev[category],
        [field]: value
      }
    }));
  };

  const resetFilters = () => {
    setFilters({
      marketCap: { min: 0, max: 5000000000000 },
      price: { min: 0, max: 1000 },
      change: { min: -50, max: 50 },
      volume: { min: 0, max: 1000000000 },
      pe: { min: 0, max: 100 },
      sector: ''
    });
  };

  return (
    <div className="min-h-screen">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Stock Screener</h1>
          <p className="text-gray-400">Find stocks that match your investment criteria</p>
        </div>

        {/* Search and Filter Controls */}
        <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-xl p-6 mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center space-y-4 lg:space-y-0 lg:space-x-4 mb-6">
            {/* Search Bar */}
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search by symbol or company name..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full bg-gray-800/50 border border-gray-700 rounded-lg pl-12 pr-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>

            {/* Filter Toggle */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-3 rounded-lg transition-colors"
            >
              <SlidersHorizontal className="w-5 h-5" />
              <span>Filters</span>
            </button>

            {/* Results Count */}
            <div className="text-gray-400">
              {filteredStocks.length} results
            </div>
          </div>

          {/* Advanced Filters */}
          {showFilters && (
            <div className="border-t border-gray-800 pt-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Market Cap Filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Market Cap</label>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="number"
                      placeholder="Min"
                      value={filters.marketCap.min || ''}
                      onChange={(e) => updateFilter('marketCap', 'min', parseFloat(e.target.value) || 0)}
                      className="bg-gray-800/50 border border-gray-700 rounded px-3 py-2 text-white text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                    />
                    <input
                      type="number"
                      placeholder="Max"
                      value={filters.marketCap.max || ''}
                      onChange={(e) => updateFilter('marketCap', 'max', parseFloat(e.target.value) || 5000000000000)}
                      className="bg-gray-800/50 border border-gray-700 rounded px-3 py-2 text-white text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                    />
                  </div>
                </div>

                {/* Price Filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Price ($)</label>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="number"
                      placeholder="Min"
                      value={filters.price.min || ''}
                      onChange={(e) => updateFilter('price', 'min', parseFloat(e.target.value) || 0)}
                      className="bg-gray-800/50 border border-gray-700 rounded px-3 py-2 text-white text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                    />
                    <input
                      type="number"
                      placeholder="Max"
                      value={filters.price.max || ''}
                      onChange={(e) => updateFilter('price', 'max', parseFloat(e.target.value) || 1000)}
                      className="bg-gray-800/50 border border-gray-700 rounded px-3 py-2 text-white text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                    />
                  </div>
                </div>

                {/* Change Filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Change (%)</label>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="number"
                      placeholder="Min"
                      value={filters.change.min || ''}
                      onChange={(e) => updateFilter('change', 'min', parseFloat(e.target.value) || -50)}
                      className="bg-gray-800/50 border border-gray-700 rounded px-3 py-2 text-white text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                    />
                    <input
                      type="number"
                      placeholder="Max"
                      value={filters.change.max || ''}
                      onChange={(e) => updateFilter('change', 'max', parseFloat(e.target.value) || 50)}
                      className="bg-gray-800/50 border border-gray-700 rounded px-3 py-2 text-white text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                    />
                  </div>
                </div>

                {/* P/E Ratio Filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">P/E Ratio</label>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="number"
                      placeholder="Min"
                      value={filters.pe.min || ''}
                      onChange={(e) => updateFilter('pe', 'min', parseFloat(e.target.value) || 0)}
                      className="bg-gray-800/50 border border-gray-700 rounded px-3 py-2 text-white text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                    />
                    <input
                      type="number"
                      placeholder="Max"
                      value={filters.pe.max || ''}
                      onChange={(e) => updateFilter('pe', 'max', parseFloat(e.target.value) || 100)}
                      className="bg-gray-800/50 border border-gray-700 rounded px-3 py-2 text-white text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                    />
                  </div>
                </div>

                {/* Sector Filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Sector</label>
                  <select
                    value={filters.sector}
                    onChange={(e) => updateFilter('sector', '', e.target.value)}
                    className="w-full bg-gray-800/50 border border-gray-700 rounded px-3 py-2 text-white text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                  >
                    <option value="">All Sectors</option>
                    {sectors.map(sector => (
                      <option key={sector} value={sector}>{sector}</option>
                    ))}
                  </select>
                </div>

                {/* Reset Button */}
                <div className="flex items-end">
                  <button
                    onClick={resetFilters}
                    className="w-full bg-gray-700 hover:bg-gray-600 text-white px-4 py-2 rounded-lg transition-colors"
                  >
                    Reset Filters
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Results Table */}
        <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-xl overflow-hidden">
          <div className="p-6">
            <h3 className="text-lg font-bold text-white mb-4">
              Screening Results ({filteredStocks.length} stocks)
            </h3>
            
            {isLoading ? (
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
            ) : (
              <>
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
                        <th className="text-center py-3 px-2 text-gray-400 font-medium">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredStocks.map((stock) => (
                        <tr key={stock.symbol} className="border-b border-gray-800/50 hover:bg-gray-800/30 transition-colors">
                          <td className="py-4 px-2">
                            <span className="text-blue-400 font-semibold">{stock.symbol}</span>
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
                              {Math.abs(stock.changePercent).toFixed(2)}%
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
                          <td className="py-4 px-2 text-center">
                            <button className="p-2 text-gray-400 hover:text-yellow-400 transition-colors">
                              <Star className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Mobile Cards */}
                <div className="lg:hidden space-y-3">
                  {filteredStocks.map((stock) => (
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

                {/* No Results */}
                {filteredStocks.length === 0 && !isLoading && (
                  <div className="text-center py-12">
                    <Filter className="w-12 h-12 text-gray-600 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-white mb-2">No stocks found</h3>
                    <p className="text-gray-400 mb-4">
                      Try adjusting your search criteria or filters
                    </p>
                    <button
                      onClick={resetFilters}
                      className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors"
                    >
                      Clear All Filters
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
