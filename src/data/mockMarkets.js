import { randomBetween } from '../utils/formatters'

// Initial market data
export const INITIAL_MARKETS = [
  {
    id: 'btc-usd',
    symbol: 'BTCUSD',
    name: 'Bitcoin',
    price: 43250.75,
    change24h: 3.45,
    volume24h: 28500000000,
    high24h: 43890.50,
    low24h: 41200.30,
    sparklineData: [
      41500, 41800, 42100, 41900, 42400, 42800, 43100, 42900, 43300, 43250
    ]
  },
  {
    id: 'eth-usd',
    symbol: 'ETHUSD',
    name: 'Ethereum',
    price: 2285.40,
    change24h: -1.23,
    volume24h: 15200000000,
    high24h: 2320.75,
    low24h: 2250.10,
    sparklineData: [
      2310, 2295, 2280, 2275, 2260, 2270, 2285, 2290, 2280, 2285
    ]
  },
  {
    id: 'aapl',
    symbol: 'AAPL',
    name: 'Apple Inc.',
    price: 189.95,
    change24h: 2.15,
    volume24h: 52000000,
    high24h: 191.20,
    low24h: 186.50,
    sparklineData: [
      186.5, 187.2, 188.0, 187.5, 188.5, 189.0, 189.5, 189.2, 189.8, 189.95
    ]
  },
  {
    id: 'spy',
    symbol: 'SPY',
    name: 'S&P 500 ETF',
    price: 456.78,
    change24h: 0.85,
    volume24h: 78000000,
    high24h: 458.90,
    low24h: 454.20,
    sparklineData: [
      454.2, 455.0, 455.5, 456.0, 455.8, 456.5, 457.0, 456.8, 457.2, 456.78
    ]
  },
  {
    id: 'gold',
    symbol: 'XAUUSD',
    name: 'Gold',
    price: 2034.50,
    change24h: -0.45,
    volume24h: 125000000,
    high24h: 2042.80,
    low24h: 2028.90,
    sparklineData: [
      2040, 2038, 2036, 2034, 2032, 2033, 2035, 2036, 2034, 2034.5
    ]
  },
  {
    id: 'eurusd',
    symbol: 'EURUSD',
    name: 'Euro/US Dollar',
    price: 1.0875,
    change24h: 0.32,
    volume24h: 185000000,
    high24h: 1.0895,
    low24h: 1.0850,
    sparklineData: [
      1.0850, 1.0855, 1.0860, 1.0865, 1.0870, 1.0875, 1.0880, 1.0878, 1.0876, 1.0875
    ]
  }
]

/**
 * Simulate live price updates
 */
export const updateMarketPrice = (market) => {
  const volatility = 0.002 // 0.2% max change
  const change = randomBetween(-volatility, volatility)
  const newPrice = market.price * (1 + change)
  
  // Update sparkline
  const newSparkline = [...market.sparklineData.slice(1), newPrice]
  
  // Calculate new 24h change
  const oldestPrice = newSparkline[0]
  const newChange24h = ((newPrice - oldestPrice) / oldestPrice) * 100
  
  return {
    ...market,
    price: newPrice,
    change24h: newChange24h,
    sparklineData: newSparkline,
    high24h: Math.max(market.high24h, newPrice),
    low24h: Math.min(market.low24h, newPrice),
  }
}

/**
 * Generate historical data for a market
 */
export const generateHistoricalData = (symbol, days = 30) => {
  const data = []
  const now = Date.now()
  const basePrice = INITIAL_MARKETS.find(m => m.symbol === symbol)?.price || 100
  
  for (let i = days; i >= 0; i--) {
    const date = new Date(now - i * 24 * 60 * 60 * 1000)
    const randomWalk = randomBetween(-0.05, 0.05)
    const price = basePrice * (1 + randomWalk * (days - i) / days)
    
    data.push({
      date: date.toISOString().split('T')[0],
      timestamp: date.getTime(),
      open: price * randomBetween(0.98, 1.02),
      high: price * randomBetween(1.0, 1.05),
      low: price * randomBetween(0.95, 1.0),
      close: price,
      volume: Math.floor(randomBetween(1000000, 10000000)),
    })
  }
  
  return data
}
