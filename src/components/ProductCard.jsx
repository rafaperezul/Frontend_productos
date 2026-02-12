const formatCurrency = (value) =>
  new Intl.NumberFormat('es-PE', {
    style: 'currency',
    currency: 'PEN',
  }).format(value)

const ProductCard = ({ product, selected, onSelect }) => {
  return (
    <button
      type="button"
      onClick={() => onSelect(product.id)}
      className={`group flex w-full flex-col overflow-hidden rounded-2xl border bg-white text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 ${
        selected
          ? 'border-slate-900 ring-2 ring-slate-900/20'
          : 'border-slate-200'
      }`}
    >
      {product.imageUrl ? (
        <img
          src={product.imageUrl}
          alt={product.name}
          className="h-44 w-full object-cover"
          loading="lazy"
        />
      ) : (
        <div className="flex h-44 items-center justify-center bg-gradient-to-br from-slate-100 via-slate-200 to-slate-300 text-sm font-semibold text-slate-600">
          Sin imagen
        </div>
      )}
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-lg font-semibold text-slate-900">
              {product.name}
            </p>
            <p className="mt-1 text-sm text-slate-600">
              {product.description}
            </p>
          </div>
          {selected ? (
            <span className="rounded-full bg-slate-900 px-2.5 py-1 text-xs font-semibold text-white">
              Seleccionado
            </span>
          ) : null}
        </div>
        <div className="mt-auto flex items-center justify-between text-sm text-slate-700">
          <span className="font-semibold text-slate-900">
            {formatCurrency(product.price)}
          </span>
          <span className="rounded-full bg-slate-100 px-2.5 py-1">
            Stock {product.stock}
          </span>
        </div>
      </div>
    </button>
  )
}

export default ProductCard
