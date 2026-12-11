import { ObjectId } from "mongodb"
import { db } from "../config/db.js"

export async function getProductos(filtros = {}) {
    const filter = { eliminado: { $ne: true } }

    if (filtros?.categoria) {
        filter.categoria = filtros.categoria
    }

    if (filtros?.nombre) {
        filter.nombre = {
            $regex: filtros.nombre,
            $options: "i"
        }
    }
    
    if (filtros?.cliente_id) {
    if (!ObjectId.isValid(filtros.cliente_id)) {
        return []
    }

    filter.cliente_id = new ObjectId(filtros.cliente_id)
}

    return await db.collection("productos").find(filter).toArray()

}

export async function getProductoById(id) {
    if (!ObjectId.isValid(id)) return null

    return await db.collection("productos").findOne({
        _id: new ObjectId(id),
        eliminado: { $ne: true }
    })
}

export async function guardarProducto(producto) {
    const nuevoProducto = {
        ...producto,
        precio: Number(producto.precio),
        eliminado: false
    }

    if (nuevoProducto.cliente_id) {
        nuevoProducto.cliente_id = new ObjectId(nuevoProducto.cliente_id)
    } else {
        delete nuevoProducto.cliente_id
    }

    const resultado = await db.collection("productos").insertOne(nuevoProducto)

    return {
        ...nuevoProducto,
        _id: resultado.insertedId
    }
}

export async function editarProducto(id, productoNuevo) {
    if (!ObjectId.isValid(id)) return null

    const datosActualizados = {
        ...productoNuevo,
        precio: Number(productoNuevo.precio)
    }

    if (datosActualizados.cliente_id) {
        datosActualizados.cliente_id = new ObjectId(datosActualizados.cliente_id)
    } else {
        delete datosActualizados.cliente_id
    }

    const resultado = await db.collection("productos").updateOne(
        {
            _id: new ObjectId(id),
            eliminado: { $ne: true }
        },
        {
            $set: datosActualizados
        }
    )

    if (resultado.matchedCount === 0) return null

    return await getProductoById(id)
}

export async function eliminarProductoLogico(id) {
    if (!ObjectId.isValid(id)) return null

    const producto = await getProductoById(id)

    if (!producto) return null

    await db.collection("productos").updateOne(
        { _id: new ObjectId(id) },
        { $set: { eliminado: true } }
    )

    return producto
}
