const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

const demoProducts = [
  {
    id: 'p-1001',
    name: 'Auriculares Nimbus',
    description: 'Cancelación de ruido con 30 horas de batería y estuche magnético.',
    price: 299.9,
    stock: 14,
    imageUrl:
      'https://plus.unsplash.com/premium_photo-1679513691474-73102089c117?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'p-1002',
    name: 'Teclado Drift 75',
    description: 'Teclado mecánico compacto con switches táctiles y backlight cálido.',
    price: 129.0,
    stock: 6,
    imageUrl:
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'p-1003',
    name: 'Silla Ergo Halo',
    description: 'Soporte lumbar ajustable y malla respirable para jornadas largas.',
    price: 389.5,
    stock: 3,
    imageUrl:
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=800&q=80',
  },
]

export const fetchProductsRequest = async () => {
  await delay(350)
  return demoProducts
}

export const createProductRequest = async (payload) => {
  await delay(350)
  return {
    ...payload,
    id: crypto.randomUUID(),
  }
}

export const updateProductRequest = async (payload) => {
  await delay(350)
  return payload
}

export const deleteProductRequest = async (productId) => {
  await delay(350)
  return { id: productId }
}
