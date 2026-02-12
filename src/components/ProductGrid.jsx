import ProductCard from './ProductCard'

const ProductGrid = ({ products, selectedId, onSelect }) => {
  if (products.length === 0) {
    return (
      <div className="rounded-3xl border border-dashed border-slate-300 bg-white/60 p-10 text-center text-sm text-slate-600">
        No hay productos cargados. Agrega uno nuevo para comenzar.
      </div>
    )
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          selected={product.id === selectedId}
          onSelect={onSelect}
        />
      ))}
    </div>
  )
}

export default ProductGrid
