import { useEffect, useState } from 'react'
import {
  getCarts,
  getProducts,
  getSingleProduct,
  getUsers,
} from '../api/fakeStoreApi'
import './FakeStoreDashboard.css'

function FakeStoreDashboard() {
  const [products, setProducts] = useState([])
  const [singleProduct, setSingleProduct] = useState(null)
  const [users, setUsers] = useState([])
  const [carts, setCarts] = useState([])
  const [productId, setProductId] = useState('1')
  const [loading, setLoading] = useState({
    products: false,
    product: false,
    users: false,
    carts: false,
  })
  const [error, setError] = useState('')

  const setLoader = (key, value) => {
    setLoading((current) => ({ ...current, [key]: value }))
  }

  const handleError = (err) => {
    setError(err?.message || 'Something went wrong while calling Fake Store API.')
  }

  const loadProducts = async () => {
    setError('')
    setLoader('products', true)
    try {
      const data = await getProducts()
      setProducts(data)
    } catch (err) {
      handleError(err)
    } finally {
      setLoader('products', false)
    }
  }

  const loadSingleProduct = async () => {
    setError('')
    setLoader('product', true)
    try {
      const data = await getSingleProduct(productId)
      setSingleProduct(data)
    } catch (err) {
      handleError(err)
    } finally {
      setLoader('product', false)
    }
  }

  const loadUsers = async () => {
    setError('')
    setLoader('users', true)
    try {
      const data = await getUsers()
      setUsers(data)
    } catch (err) {
      handleError(err)
    } finally {
      setLoader('users', false)
    }
  }

  const loadCarts = async () => {
    setError('')
    setLoader('carts', true)
    try {
      const data = await getCarts()
      setCarts(data)
    } catch (err) {
      handleError(err)
    } finally {
      setLoader('carts', false)
    }
  }

  useEffect(() => {
    loadProducts()
  }, [])

  return (
    <section className="dashboard">
      <header className="hero">
        <p className="eyebrow">React + Axios Demo</p>
        <h1>Fake Store API Playground</h1>
        <p>
          Fetch products, users, carts, and a single product from a clean UI.
        </p>
      </header>

      {error && <p className="error-banner">{error}</p>}

      <div className="controls">
        <button type="button" onClick={loadProducts} disabled={loading.products}>
          {loading.products ? 'Loading products...' : 'Get All Products'}
        </button>
        <button type="button" onClick={loadUsers} disabled={loading.users}>
          {loading.users ? 'Loading users...' : 'Get All Users'}
        </button>
        <button type="button" onClick={loadCarts} disabled={loading.carts}>
          {loading.carts ? 'Loading carts...' : 'Get All Carts'}
        </button>
        <div className="single-product-control">
          <input
            type="number"
            min="1"
            max="20"
            value={productId}
            onChange={(event) => setProductId(event.target.value)}
          />
          <button
            type="button"
            onClick={loadSingleProduct}
            disabled={loading.product}
          >
            {loading.product ? 'Loading product...' : 'Get Product By ID'}
          </button>
        </div>
      </div>

      <div className="grid">
        <article className="panel">
          <h2>Products ({products.length})</h2>
          <ul className="product-list">
            {products.map((product) => (
              <li key={product.id}>
                <img src={product.image} alt={product.title} loading="lazy" />
                <div>
                  <h3>{product.title}</h3>
                  <p>${product.price}</p>
                </div>
              </li>
            ))}
          </ul>
        </article>

        <article className="panel">
          <h2>Single Product</h2>
          {singleProduct ? (
            <div className="single-product">
              <img src={singleProduct.image} alt={singleProduct.title} />
              <h3>{singleProduct.title}</h3>
              <p>${singleProduct.price}</p>
              <p>{singleProduct.description}</p>
            </div>
          ) : (
            <p className="placeholder">Click "Get Product By ID" to load data.</p>
          )}
        </article>

        <article className="panel compact">
          <h2>Users ({users.length})</h2>
          <ul>
            {users.map((user) => (
              <li key={user.id}>
                {user.name.firstname} {user.name.lastname}
              </li>
            ))}
          </ul>
        </article>

        <article className="panel compact">
          <h2>Carts ({carts.length})</h2>
          <ul>
            {carts.map((cart) => (
              <li key={cart.id}>
                Cart #{cart.id} | User #{cart.userId} | Items: {cart.products.length}
              </li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  )
}

export default FakeStoreDashboard
