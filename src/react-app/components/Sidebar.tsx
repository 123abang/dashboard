import { useState } from 'react';
import { NavLink } from 'react-router';
import { 
  BarChart3, 
  TrendingUp, 
  PieChart, 
  Search, 
  Briefcase, 
  Building2, 
  Menu,
  X,
  ChevronDown,
  Activity
} from 'lucide-react';

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    crypto: true,
    stocks: true
  });

  const toggleSection = (section: string) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const navigation = [
    {
      section: 'crypto',
      title: 'Cryptocurrency',
      icon: TrendingUp,
      items: [
        { name: 'Dashboard', href: '/', icon: BarChart3 },
        { name: 'Market Overview', href: '/crypto/market', icon: PieChart },
        { name: 'Portfolio', href: '/crypto/portfolio', icon: Briefcase }
      ]
    },
    {
      section: 'stocks',
      title: 'Stock Market',
      icon: Building2,
      items: [
        { name: 'Stock Dashboard', href: '/stocks', icon: BarChart3 },
        { name: 'Market Sectors', href: '/stocks/sectors', icon: PieChart },
        { name: 'Stock Screener', href: '/stocks/screener', icon: Search },
        { name: 'Portfolio', href: '/stocks/portfolio', icon: Briefcase }
      ]
    }
  ];

  const NavItem = ({ item, isNested = false }: { item: any; isNested?: boolean }) => (
    <NavLink
      to={item.href}
      onClick={() => setIsOpen(false)}
      className={({ isActive }) =>
        `flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 group ${
          isNested ? 'ml-4' : ''
        } ${
          isActive
            ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20'
            : 'text-gray-300 hover:bg-gray-800 hover:text-white'
        }`
      }
    >
      <item.icon className="w-5 h-5 flex-shrink-0" />
      <span className="font-medium">{item.name}</span>
    </NavLink>
  );

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-gray-900 text-white rounded-lg border border-gray-700 hover:bg-gray-800 transition-colors"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/50 z-30"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-40 w-64 bg-gray-900/95 backdrop-blur-sm border-r border-gray-800 transform transition-transform duration-300 ease-in-out lg:transform-none ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="flex items-center space-x-3 p-6 border-b border-gray-800">
            <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-2 rounded-lg">
              <Activity className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-white">FinanceVault</h1>
              <p className="text-xs text-gray-400">Market Intelligence</p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 overflow-y-auto">
            <div className="space-y-6">
              {navigation.map((section) => (
                <div key={section.section}>
                  <button
                    onClick={() => toggleSection(section.section)}
                    className="w-full flex items-center justify-between px-2 py-2 text-gray-400 hover:text-white transition-colors group"
                  >
                    <div className="flex items-center space-x-2">
                      <section.icon className="w-4 h-4" />
                      <span className="text-sm font-medium">{section.title}</span>
                    </div>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${
                        expandedSections[section.section] ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  
                  {expandedSections[section.section] && (
                    <div className="mt-2 space-y-1">
                      {section.items.map((item) => (
                        <NavItem key={item.href} item={item} isNested />
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </nav>

          {/* Bottom Info */}
          <div className="p-4 border-t border-gray-800">
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="flex items-center space-x-2 mb-2">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-xs text-gray-400">Market Status</span>
              </div>
              <div className="text-sm text-white font-medium">Markets Open</div>
              <div className="text-xs text-gray-400">NYSE • NASDAQ • CME</div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
