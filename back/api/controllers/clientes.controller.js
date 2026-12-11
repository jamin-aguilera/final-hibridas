
import * as clienteService from "../../services/clientes.service.js"

export async function getClientes(req, res) {
    try {
        const clientes = await clienteService.getClientes()
        res.status(200).json(clientes)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

export async function getClienteById(req, res) {
    try {
        const cliente = await clienteService.getClienteById(req.params.id)

        if (!cliente) {
            return res.status(404).json({ message: "Cliente no encontrado" })
        }

        res.status(200).json(cliente)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

export async function crearCliente(req, res) {
    try {
        const cliente = await clienteService.crearCliente(req.body)
        res.status(201).json(cliente)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

export async function editarCliente(req, res) {
    try {
        const cliente = await clienteService.editarCliente(
            req.params.id,
            req.body
        )

        if (!cliente) {
            return res.status(404).json({ message: "Cliente no encontrado" })
        }

        res.status(200).json(cliente)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

export async function eliminarCliente(req, res) {
    try {
        const eliminado = await clienteService.eliminarCliente(req.params.id)

        if (!eliminado) {
            return res.status(404).json({ message: "Cliente no encontrado" })
        }

        res.status(200).json({ message: "Cliente eliminado correctamente" })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

export async function getProductosPorCliente(req, res) {
    try {
        const productos = await clienteService.getProductosPorCliente(
            req.params.id
        )

        if (productos === null) {
            return res.status(400).json({
                message: "ID de cliente inválido"
            })
        }

        res.status(200).json(productos)

    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}
