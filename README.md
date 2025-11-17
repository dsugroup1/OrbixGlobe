# OrbixGloble Trading Platform

A modern, production-ready React trading platform built with Vite, Tailwind CSS, and Recharts. Features real-time market data, interactive charts, and a complete multi-page experience for retail and institutional traders.

![OrbixGloble](./public/logo.svg)

## 🚀 Features

- **Real-time Market Data**: Live price updates with mock data simulation
- **Interactive Charts**: Advanced charting with multiple timeframes (1D, 1W, 1M, 1Y)
- **Multi-page Navigation**: Home, Markets, Services, About, and Contact pages
- **Dark/Light Mode**: Fully responsive theme switcher with persistent storage
- **Accessible UI**: WCAG AA compliant with keyboard navigation and ARIA attributes
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Modern Stack**: React 18, Vite, React Router, Recharts

## 📋 Prerequisites

- Node.js 16+ and npm/yarn
- Modern web browser

## 🛠️ Installation

1. **Clone or navigate to the project directory**:
   ```bash
   cd orbixgloble
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

## 🎯 Available Scripts

- **Development Server**:
  ```bash
  npm run dev
  ```
  Starts the development server at `http://localhost:3000`

- **Build for Production**:
  ```bash
  npm run build
  ```
  Creates an optimized production build in the `dist` folder

- **Preview Production Build**:
  ```bash
  npm run preview
  ```
  Previews the production build locally

- **Lint Code**:
  ```bash
  npm run lint
  ```
  Runs ESLint to check for code quality issues

- **Format Code**:
  ```bash
  npm run format
  ```
  Formats code using Prettier

- **Run Tests**:
  ```bash
  npm run test
  ```
  Runs the test suite with Vitest

## 📁 Project Structure

```
orbixgloble/
├── public/
│   └── logo.svg                    # Logo file
├── src/
│   ├── assets/
│   │   └── Logo.jsx                # React logo component
│   ├── components/
│   │   ├── Header.jsx              # Navigation header
│   │   ├── Footer.jsx              # Footer with links
│   │   ├── Hero.jsx                # Homepage hero section
│   │   ├── MarketCard.jsx          # Individual market card with sparkline
│   │   ├── MarketsGrid.jsx         # Market snapshot grid
│   │   ├── ChartPanel.jsx          # Interactive chart component
│   │   ├── Services.jsx            # Services/solutions section
│   │   ├── WhyOrbix.jsx            # Feature highlights
│   │   ├── Testimonials.jsx        # Customer testimonials
│   │   └── ContactForm.jsx         # Contact form component
│   ├── contexts/
│   │   └── ThemeContext.jsx        # Theme and auth context
│   ├── data/
│   │   ├── mockMarkets.js          # Mock market data
│   │   └── mockCandles.js          # Mock candlestick data
│   ├── hooks/
│   │   └── useMarkets.js           # Custom hook for live market updates
│   ├── pages/
│   │   ├── Home.jsx                # Homepage
│   │   ├── Markets.jsx             # Markets page
│   │   ├── Services.jsx            # Services page
│   │   ├── About.jsx               # About page
│   │   └── Contact.jsx             # Contact page
│   ├── utils/
│   │   └── formatters.js           # Utility functions
│   ├── __tests__/
│   │   └── Hero.test.jsx           # Example test
│   ├── test/
│   │   └── setup.js                # Test setup
│   ├── App.jsx                     # Main app component
│   ├── main.jsx                    # Entry point
│   └── index.css                   # Global styles
├── logo-generator.txt              # AI logo generation prompt
├── package.json
├── vite.config.js
├── tailwind.config.js
├── vitest.config.js
└── README.md
```

## 🎨 Design System

### Color Palette

The platform uses a carefully selected color scheme optimized for trading interfaces:

- **Primary Navy**: `#0B2340` - Main brand color
- **Secondary Slate**: `#2D3A4A` - Supporting color
- **Profit Green**: `#00B37E` - Positive price movements
- **Loss Red**: `#FF4D4F` - Negative price movements
- **Gold Accent**: `#D4AF37` - Premium highlights
- **Neutral Gray**: `#F7FAFC` - Backgrounds

### Typography

- **Display Font**: Poppins (headings)
- **Body Font**: Inter (content)
- **Mono Font**: Fira Code (code/numbers)

## 🔧 Configuration

### Tailwind CSS

The `tailwind.config.js` includes:
- Custom color palette
- Extended animations
- Form, typography, and aspect-ratio plugins
- Dark mode support

### Vite

Configured for optimal development experience with:
- React Fast Refresh
- Port 3000 by default
- Production source maps

## 📊 Mock Data

### Live Market Updates

The `useMarkets` hook simulates real-time price updates every 3 seconds:

```javascript
const { markets, isLoading } = useMarkets()
```

Markets include: BTC/USD, ETH/USD, AAPL, SPY, XAU/USD, EUR/USD

### Chart Data

Multiple timeframes available for each instrument:
- **1D**: Last 30 days
- **1W**: Last 52 weeks
- **1M**: Last 12 months
- **1Y**: Last 5 years

## 🔌 Replacing Mock Data with Real APIs

To connect to a real market data provider:

1. **Install an API client** (e.g., for Alpha Vantage, Binance, or IEX):
   ```bash
   npm install axios
   ```

2. **Update `src/data/mockMarkets.js`**:
   ```javascript
   import axios from 'axios'
   
   export const fetchLiveMarkets = async () => {
     const response = await axios.get('YOUR_API_ENDPOINT')
     return response.data
   }
   ```

3. **Modify `useMarkets` hook** in `src/hooks/useMarkets.js`:
   ```javascript
   useEffect(() => {
     const loadData = async () => {
       const liveData = await fetchLiveMarkets()
       setMarkets(liveData)
     }
     loadData()
   }, [])
   ```

4. **Popular API providers**:
   - **Stocks**: Alpha Vantage, Polygon.io, IEX Cloud
   - **Crypto**: Binance API, CoinGecko, CryptoCompare
   - **Forex**: OANDA, Forex.com API

## 🔐 Adding Authentication

The project includes a placeholder auth system in `ThemeContext.jsx`. To add real authentication:

1. **Install Firebase or Auth0**:
   ```bash
   npm install firebase
   # or
   npm install @auth0/auth0-react
   ```

2. **Update ThemeContext** with real auth logic:
   ```javascript
   const signIn = async (email, password) => {
     const user = await firebase.auth().signInWithEmailAndPassword(email, password)
     setUser(user)
   }
   ```

3. **Protect routes** using React Router:
   ```javascript
   <Route path="/dashboard" element={
     <PrivateRoute><Dashboard /></PrivateRoute>
   } />
   ```

## 🚀 Deployment

### Vercel (Recommended)

1. Install Vercel CLI:
   ```bash
   npm i -g vercel
   ```

2. Deploy:
   ```bash
   vercel
   ```

### Netlify

1. Build the project:
   ```bash
   npm run build
   ```

2. Deploy the `dist` folder via Netlify CLI or drag-and-drop

### Traditional Hosting

Build and upload the `dist` folder to any static hosting service:
```bash
npm run build
```

## 🧪 Testing

The project includes a basic test setup with Vitest and React Testing Library.

Run tests:
```bash
npm run test
```

Example test location: `src/__tests__/Hero.test.jsx`

## ♿ Accessibility

- ✅ WCAG AA color contrast
- ✅ Keyboard navigation support
- ✅ ARIA labels and roles
- ✅ Focus indicators on interactive elements
- ✅ Semantic HTML structure
- ✅ Alt text for images

## 🎯 Performance

- Tree-shaking and code splitting via Vite
- Lazy loading of chart components
- Optimized animations with CSS transforms
- Responsive images and SVGs
- Production build < 500KB (gzipped)

## 🌐 Browser Support

- Chrome (last 2 versions)
- Firefox (last 2 versions)
- Safari (last 2 versions)
- Edge (last 2 versions)

## 📝 License

This project is for demonstration purposes. Modify and use as needed.

## 🤝 Contributing

This is a demonstration project. Feel free to fork and customize for your needs.

## 📧 Support

For questions or issues:
- Email: support@orbixgloble.com (demo)
- GitHub Issues: Create an issue in the repository

## 🎨 Logo Generation

See `logo-generator.txt` for the AI prompt to generate custom logo variations.

## 🔮 Future Enhancements

- Real-time WebSocket connections for market data
- User authentication and account management
- Portfolio tracking and analytics
- Order execution (paper trading)
- Advanced charting indicators (RSI, MACD, etc.)
- Mobile native apps (React Native)
- Push notifications for price alerts
- Social trading features

---

**Built with ❤️ for traders worldwide**
