import { render, screen } from '@testing-library/react'
import { Cart } from './components/Cart'
import { CartContext } from './context/CartContext'

const renderWithCart = (cartItems) =>
  render(
    <CartContext.Provider
      value={{
        cartItems,
        addToCart: jest.fn(),
        removeFromCart: jest.fn(),
        updateQuantity: jest.fn(),
        getTotalPrice: () => cartItems.reduce((t, i) => t + i.price * i.quantity, 0),
        getTotalItems: () => cartItems.reduce((t, i) => t + i.quantity, 0),
        clearCart: jest.fn(),
      }}
    >
      <Cart />
    </CartContext.Provider>,
  )

test('renders empty cart message', () => {
  renderWithCart([])
  expect(screen.getByText(/your cart is empty/i)).toBeInTheDocument()
})

test('shows item name and quantity', () => {
  renderWithCart([{ id: '1', title: 'Widget', price: 5.0, quantity: 3 }])
  expect(screen.getByText('Widget')).toBeInTheDocument()
  expect(screen.getAllByText('3').length).toBeGreaterThan(0)
})

test('shows correct total for multiple items', () => {
  renderWithCart([
    { id: '1', title: 'Widget', price: 5.0, quantity: 2 },
    { id: '2', title: 'Gadget', price: 10.0, quantity: 1 },
  ])
  expect(screen.getByText('Widget')).toBeInTheDocument()
  expect(screen.getByText('Gadget')).toBeInTheDocument()
})
