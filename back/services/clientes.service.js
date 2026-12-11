import { ObjectId } from "mongodb"
import { db } from "../config/db.js"

export async function getClientes() {
    return await db.collection("clientes").find().toArray()
}

export async function getClienteById(id) {
    if (!ObjectId.isValid(id)) return null

    return await db.collection("clientes").findOne({
        _id: new ObjectId(id)
    })
}

export async function crearCliente(cliente) {
    const resultado = await db.collection("clientes").insertOne(cliente)

    return {
        ...cliente,
        _id: resultado.insertedId
    }
}

export async function editarCliente(id, clienteNuevo) {
    if (!ObjectId.isValid(id)) return null

    const resultado = await db.collection("clientes").updateOne(
        { _id: new ObjectId(id) },
        { $set: clienteNuevo }
    )

    if (resultado.matchedCount === 0) return null

    return await getClienteById(id)
}

export async function eliminarCliente(id) {
    if (!ObjectId.isValid(id)) return false

    const resultado = await db.collection("clientes").deleteOne({
        _id: new ObjectId(id)
    })

    return resultado.deletedCount > 0
}

export async function getProductosPorCliente(clienteId) {
    if (!ObjectId.isValid(clienteId)) return null

    const filter = {
        cliente_id: new ObjectId(clienteId),
        eliminado: { $ne: true }
    }

    return await db.collection("productos").find(filter).toArray()
}
