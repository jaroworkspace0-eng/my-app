import { render, screen, waitFor } from '@testing-library/react'
import { ProductListingPage } from './components/ProductListingPage'
import { CartProvider } from './context/CartContext'

const renderWithCart = (ui) => render(<CartProvider>{ui}</CartProvider>)

beforeEach(() => {
  global.fetch = jest.fn()
})
afterEach(() => {
  jest.resetAllMocks()
})

test('shows loading state initially', () => {
  global.fetch.mockReturnValueOnce(new Promise(() => {}))
  renderWithCart(<ProductListingPage />)
  expect(screen.getByText(/loading/i)).toBeInTheDocument()
})

test('renders products after fetch', async () => {
  global.fetch.mockResolvedValueOnce({
    ok: true,
    json: async () => [
      {
        id: '1',
        title: 'Product A',
        price: 10,
        description: 'Desc A',
        image: 'a.jpg',
        category: "men's clothing",
      },
      {
        id: '2',
        title: 'Product B',
        price: 20,
        description: 'Desc B',
        image: 'b.jpg',
        category: "women's clothing",
      },
    ],
  })
  renderWithCart(<ProductListingPage />)
  await waitFor(() => expect(screen.getByText('Product A')).toBeInTheDocument(), { timeout: 3000 })
  expect(screen.getByText('Product B')).toBeInTheDocument()
})

test('shows error on API failure', async () => {
  global.fetch.mockResolvedValueOnce({ ok: false, status: 500 })
  renderWithCart(<ProductListingPage />)
  await waitFor(() => expect(screen.getByText(/HTTP error/i)).toBeInTheDocument())
})
