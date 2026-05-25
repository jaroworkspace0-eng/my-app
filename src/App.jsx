import { CartProvider } from './context/CartContext'
import { ProductListingPage } from './components/ProductListingPage'
import './App.css'

function App() {
  return (
    <CartProvider>
      <ProductListingPage />
    </CartProvider>
  )
}

export default App
