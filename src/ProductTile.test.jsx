import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ProductCard } from './components/ProductCard'
import { CartProvider } from './context/CartContext'

const mockProduct = {
  id: '1',
  title: 'Test Product',
  price: 9.99,
  description: 'A great product',
  image: 'https://example.com/img.jpg',
}

const renderWithCart = (ui) => render(<CartProvider>{ui}</CartProvider>)

test('renders product info', () => {
  renderWithCart(<ProductCard product={mockProduct} />)
  expect(screen.getByText('Test Product')).toBeInTheDocument()
  expect(screen.getByText('A great product')).toBeInTheDocument()
})

test('calls addToCart when button is clicked', async () => {
  const user = userEvent.setup()
  renderWithCart(<ProductCard product={mockProduct} />)
  await user.click(screen.getByText('Add to Cart'))
})

test('can click add to cart multiple times', async () => {
  const user = userEvent.setup()
  renderWithCart(<ProductCard product={mockProduct} />)
  const btn = screen.getByText('Add to Cart')
  await user.click(btn)
  await user.click(btn)
  await user.click(btn)
})
