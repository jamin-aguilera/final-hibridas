import { productosSchema } from "../schemas/productos.schema.js"

export function validateProducto(req, res, next) {
    const resultado = productosSchema.safeParse(req.body)

    if (!resultado.success) {
        return res.status(400).json({
            errores: resultado.error.issues.map(error => error.message)
        })
    }

    req.body = resultado.data

    next()
}
