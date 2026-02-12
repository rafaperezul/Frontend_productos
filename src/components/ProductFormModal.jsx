import { useEffect, useState } from 'react'

const ProductFormModal = function({ open, mode, initialValues, onClose, onSubmit, isSaving }) {
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [price, setPrice] = useState('')
  const [stock, setStock] = useState('')
  const [imageUrl, setImageUrl] = useState('')

  useEffect(function() {
    if (open) {
      if (initialValues) {
        setName(initialValues.name || '')
        setDescription(initialValues.description || '')
        setPrice(initialValues.price || '')
        setStock(initialValues.stock || '')
        setImageUrl(initialValues.imageUrl || '')
      } else {
        setName('')
        setDescription('')
        setPrice('')
        setStock('')
        setImageUrl('')
      }
    }
  }, [open, initialValues])

  if (!open) return null

  function handleNameChange(event) {
    setName(event.target.value)
  }

  function handleDescriptionChange(event) {
    setDescription(event.target.value)
  }

  function handlePriceChange(event) {
    setPrice(event.target.value)
  }

  function handleStockChange(event) {
    setStock(event.target.value)
  }

  function handleImageUrlChange(event) {
    setImageUrl(event.target.value)
  }

  function handleSubmit(event) {
    event.preventDefault()
    const payload = {
      name,
      description,
      price: Number(price),
      stock: Number(stock),
      imageUrl,
    }
    onSubmit(payload)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 px-4 py-8">
      <div className="w-full max-w-lg rounded-3xl bg-white p-6 shadow-xl">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
              {mode === 'create' ? 'Nuevo producto' : 'Editar producto'}
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-slate-900">
              {mode === 'create'
                ? 'Agrega un producto a tu catálogo'
                : 'Actualiza la información del producto'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-slate-200 px-3 py-1 text-sm text-slate-600 transition hover:border-slate-400"
          >
            Cerrar
          </button>
        </div>
        <form className="mt-6 grid gap-4" onSubmit={handleSubmit}>
          <label className="grid gap-2 text-sm font-medium text-slate-700">
            Nombre
            <input
              name="name"
              value={name}
              onChange={handleNameChange}
              required
              className="rounded-2xl border border-slate-200 px-4 py-2.5 text-sm text-slate-900 outline-none transition focus:border-slate-900"
            />
          </label>
          <label className="grid gap-2 text-sm font-medium text-slate-700">
            Descripción
            <textarea
              name="description"
              value={description}
              onChange={handleDescriptionChange}
              required
              rows={3}
              className="rounded-2xl border border-slate-200 px-4 py-2.5 text-sm text-slate-900 outline-none transition focus:border-slate-900"
            />
          </label>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-2 text-sm font-medium text-slate-700">
              Precio
              <input
                type="number"
                min="0"
                step="0.01"
                name="price"
                value={price}
                onChange={handlePriceChange}
                required
                className="rounded-2xl border border-slate-200 px-4 py-2.5 text-sm text-slate-900 outline-none transition focus:border-slate-900"
              />
            </label>
            <label className="grid gap-2 text-sm font-medium text-slate-700">
              Stock
              <input
                type="number"
                min="0"
                step="1"
                name="stock"
                value={stock}
                onChange={handleStockChange}
                required
                className="rounded-2xl border border-slate-200 px-4 py-2.5 text-sm text-slate-900 outline-none transition focus:border-slate-900"
              />
            </label>
          </div>
          <label className="grid gap-2 text-sm font-medium text-slate-700">
            Imagen (URL)
            <input
              type="url"
              name="imageUrl"
              value={imageUrl}
              onChange={handleImageUrlChange}
              required
              placeholder="https://..."
              className="rounded-2xl border border-slate-200 px-4 py-2.5 text-sm text-slate-900 outline-none transition focus:border-slate-900"
            />
          </label>
          <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={onClose}
              className="rounded-full border border-slate-200 px-5 py-2 text-sm font-semibold text-slate-600 transition hover:border-slate-400"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={isSaving}
              className="rounded-full bg-slate-900 px-6 py-2 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSaving
                ? 'Guardando...'
                : mode === 'create'
                  ? 'Agregar producto'
                  : 'Guardar cambios'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default ProductFormModal
