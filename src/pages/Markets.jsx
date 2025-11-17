import MarketsGrid from '../components/MarketsGrid'
import ChartPanel from '../components/ChartPanel'

export default function Markets() {
  return (
    <main className="min-h-screen">
      {/* Page Header */}
      <section className="gradient-bg text-white py-16">
        <div className="section-container">
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">
            Global Markets
          </h1>
          <p className="text-lg md:text-xl text-neutral-100 max-w-2xl">
            Real-time pricing and advanced analytics across stocks, crypto, forex, and commodities
          </p>
        </div>
      </section>

      {/* Interactive Chart */}
      <ChartPanel />

      {/* All Markets */}
      <MarketsGrid />

      {/* Market Info */}
      <section className="py-16 bg-neutral">
        <div className="section-container">
          <div className="max-w-4xl mx-auto">
            <h2 className="section-title text-center mb-8">Market Coverage</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="card">
                <h3 className="font-display font-bold text-xl text-primary mb-4">
                  Asset Classes
                </h3>
                <ul className="space-y-2">
                  {['Cryptocurrencies', 'US Equities', 'Global Indices', 'Forex Pairs', 'Precious Metals', 'Energy & Commodities'].map((item) => (
                    <li key={item} className="flex items-center text-neutral-600">
                      <svg className="w-5 h-5 mr-2 text-profit" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="card">
                <h3 className="font-display font-bold text-xl text-primary mb-4">
                  Trading Hours
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center pb-2 border-b border-neutral-200">
                    <span className="text-neutral-600">Crypto</span>
                    <span className="font-semibold text-primary">24/7</span>
                  </div>
                  <div className="flex justify-between items-center pb-2 border-b border-neutral-200">
                    <span className="text-neutral-600">US Markets</span>
                    <span className="font-semibold text-primary">9:30 AM - 4:00 PM ET</span>
                  </div>
                  <div className="flex justify-between items-center pb-2 border-b border-neutral-200">
                    <span className="text-neutral-600">Forex</span>
                    <span className="font-semibold text-primary">24/5</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-neutral-600">Extended Hours</span>
                    <span className="font-semibold text-profit">Available</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

