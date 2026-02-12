import { useEffect, useState } from 'react'
import ProductGrid from '../components/ProductGrid'
import ProductFormModal from '../components/ProductFormModal'
import ConfirmModal from '../components/ConfirmModal'
// import {
//   createProductRequest,
//   deleteProductRequest,
//   fetchProductsRequest,
//   updateProductRequest,
// } from '../mocks/productsApi'

import {
  fetchProductsRequest,
  createProductRequest,
  updateProductRequest,
  deleteProductRequest
} from "../services/services"

function Page() {
  const [products, setProducts] = useState([])
  const [selectedId, setSelectedId] = useState(null)
  const [modalMode, setModalMode] = useState('create')
  const [modalOpen, setModalOpen] = useState(false)
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(function() {
    (async function load() {
      setIsLoading(true)
      const data = await fetchProductsRequest() // Cambiar para trabajar con Backend
      setProducts(data)
      setIsLoading(false)
    })()
    // load()
    // return function() {
    //   active = false
    // }
  }, [])

  const selectedProduct = products.find(function(product) {
    return product.id === selectedId
  }) || null

  function openCreateModal() {
    setModalMode('create')
    setModalOpen(true)
  }

  function openEditModal() {
    if (!selectedProduct) return
    setModalMode('edit')
    setModalOpen(true)
  }

  function closeModal() {
    setModalOpen(false)
  }

  async function handleSubmit(payload) {
    setIsSaving(true)
    if (modalMode === 'create') {
      const created = await createProductRequest(payload)
      setProducts(function(prev) {
        return [created, ...prev]
      })
      setSelectedId(created.id)
    } else if (selectedProduct) {
      const updated = await updateProductRequest({
        ...selectedProduct,
        ...payload,
      })
      setProducts(function(prev) {
        return prev.map(function(product) {
          return product.id === updated.id ? updated : product
        })
      })
    }
    setIsSaving(false)
    setModalOpen(false)
  }

  async function handleDelete() {
    if (!selectedProduct) {
      setConfirmOpen(false)
      return
    }
    setIsDeleting(true)
    await deleteProductRequest(selectedProduct.id)
    setProducts(function(prev) {
      return prev.filter(function(product) {
        return product.id !== selectedProduct.id
      })
    })
    setSelectedId(null)
    setIsDeleting(false)
    setConfirmOpen(false)
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-10">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
              Catálogo
            </p>
            <h1 className="mt-2 text-3xl font-semibold text-slate-900">
              Gestión de productos
            </h1>
            <p className="mt-2 text-sm text-slate-600">
              Selecciona un producto para editarlo o eliminarlo.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={openCreateModal}
              className="rounded-full bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800"
            >
              Agregar producto
            </button>
            <button
              type="button"
              onClick={openEditModal}
              disabled={!selectedProduct}
              className="rounded-full border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-600 transition hover:border-slate-400 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Editar seleccionado
            </button>
            <button
              type="button"
              onClick={function() {
                setConfirmOpen(true)
              }}
              disabled={!selectedProduct}
              className="rounded-full border border-rose-200 px-5 py-2.5 text-sm font-semibold text-rose-600 transition hover:border-rose-300 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Eliminar seleccionado
            </button>
          </div>
        </header>

        {isLoading ? (
          <div className="rounded-3xl border border-dashed border-slate-300 bg-white/60 p-10 text-center text-sm text-slate-600">
            Cargando productos...
          </div>
        ) : (
          <ProductGrid
            products={products}
            selectedId={selectedId}
            onSelect={setSelectedId}
          />
        )}
      </div>

      <ProductFormModal
        open={modalOpen}
        mode={modalMode}
        initialValues={
          modalMode === 'edit' && selectedProduct
            ? selectedProduct
            : undefined
        }
        onClose={closeModal}
        onSubmit={handleSubmit}
        isSaving={isSaving}
      />

      <ConfirmModal
        open={confirmOpen}
        title="Eliminar producto"
        description={
          selectedProduct
            ? `Se eliminará “${selectedProduct.name}” de la lista. Esta acción no se puede deshacer.`
            : 'Selecciona un producto para continuar.'
        }
        confirmLabel="Eliminar"
        onCancel={function() {
          setConfirmOpen(false)
        }}
        onConfirm={handleDelete}
        isLoading={isDeleting}
      />
    </div>
  )
}

export default Page
