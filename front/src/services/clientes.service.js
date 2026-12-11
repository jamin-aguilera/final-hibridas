import { call } from "./api.service"

export function getClientes() {
    return call("/clientes")
}

export function getClienteById(id) {
    return call(`/clientes/${id}`)
}

export function crearCliente(cliente) {
    return call("/clientes", "POST", cliente)
}

export function editarCliente(id, cliente) {
    return call(`/clientes/${id}`, "PUT", cliente)
}

export function eliminarCliente(id) {
    return call(`/clientes/${id}`, "DELETE")
}
