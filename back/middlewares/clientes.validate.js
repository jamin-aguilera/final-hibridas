import { clientesSchema } from "../schemas/clientes.schema.js"

export function validateCliente(req, res, next) {
    const resultado = clientesSchema.safeParse(req.body)

    if (!resultado.success) {
        return res.status(400).json({
            errores: resultado.error.issues.map(error => error.message)
        })
    }

    req.body = resultado.data

    next()
}
