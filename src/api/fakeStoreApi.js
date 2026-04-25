import axios from 'axios'

const fakeStoreApi = axios.create({
  baseURL: 'https://fakestoreapi.com',
  timeout: 10000,
})

export const getProducts = async () => {
  const response = await fakeStoreApi.get('/products')
  return response.data
}

export const getSingleProduct = async (id) => {
  const response = await fakeStoreApi.get(`/products/${id}`)
  return response.data
}

export const getCarts = async () => {
  const response = await fakeStoreApi.get('/carts')
  return response.data
}

export const getUsers = async () => {
  const response = await fakeStoreApi.get('/users')
  return response.data
}
