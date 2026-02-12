export async function fetchProductsRequest() {
    const resp = await fetch("http://localhost:8000/productos")

    if (resp.status != 200) {
        return null
    }

    const data = await resp.json()
    return data.data
}

export async function createProductRequest(producto) {
    const resp = await fetch("http://localhost:8000/productos", {
        method : "post",
        body : JSON.stringify(producto),
        headers : {
            "Content-Type" : "application/json"
        }
    })

    if (resp.status != 200) {
        const data = await resp.json()
        console.error(data.detail)
        return null
    }

    const data = await resp.json()
    return data.data
}

export async function updateProductRequest(producto) {
    const resp = await fetch("http://localhost:8000/productos", {
        method : "put",
        body : JSON.stringify(producto),
        headers : {
            "Content-Type" : "application/json"
        }
    })

    if (resp.status != 200) {
        const data = await resp.json()
        console.error(data.detail)
        return null
    }

    const data = await resp.json()
    return data.data
}

export async function deleteProductRequest(id) {
    const resp = await fetch("http://localhost:8000/productos/" + id, {
        method : "delete"
    })

    if (resp.status != 200) {
        const data = await resp.json()
        console.error(data.detail)
        return null
    }
}