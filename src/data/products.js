export const products = [
  { id: '1', name: 'Remera', category: 'ropa', price: 1200, description: 'Remera de algodón' },
  { id: '2', name: 'Pantalón', category: 'ropa', price: 2500, description: 'Pantalón jean' },
  { id: '3', name: 'Zapatillas', category: 'calzado', price: 4500, description: 'Zapatillas deportivas' },
]

export const getProducts = () =>
  new Promise(resolve => setTimeout(() => resolve(products), 800))

export const getProductById = (id) =>
  new Promise(resolve =>
    setTimeout(() => resolve(products.find(p => p.id === id)), 800)
  )
