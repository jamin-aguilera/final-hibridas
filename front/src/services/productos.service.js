import { call } from "./api.service"

export function getProductos(filtros = {}) {
    const params = new URLSearchParams()

    if (filtros.categoria) {
        params.append("categoria", filtros.categoria)
    }

    if (filtros.nombre) {
        params.append("nombre", filtros.nombre)
    }

    if (filtros.cliente_id) {
        params.append("cliente_id", filtros.cliente_id)
    }

    const query = params.toString()

    return call(`/productos${query ? `?${query}` : ""}`)
}


export function getProductoById(id) {
    return call(`/productos/${id}`)
}

export function crearProducto(producto) {
    return call("/productos", "POST", producto)
}

export function editarProducto(id, producto) {
    return call(`/productos/${id}`, "PUT", producto)
}

export function eliminarProducto(id) {
    return call(`/productos/${id}`, "DELETE")
}
