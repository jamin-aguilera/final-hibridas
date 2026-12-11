import { usersRegisterSchema, usersLoginSchema } from "../schemas/usuario.schema.js"

export function validateRegister(req, res, next) {
    const resultado = usersRegisterSchema.safeParse(req.body)

    if (!resultado.success) {
        return res.status(400).json({
            errores: resultado.error.issues.map(error => error.message)
        })
    }

    req.body = resultado.data

    next()
}

export function validateLogin(req, res, next) {
    const resultado = usersLoginSchema.safeParse(req.body)

    if (!resultado.success) {
        return res.status(400).json({
            errores: resultado.error.issues.map(error => error.message)
        })
    }

    req.body = resultado.data

    next()
}
