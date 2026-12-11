import jwt from "jsonwebtoken"
import "dotenv/config"

export function validateToken(req, res, next) {
    try {
        const authHeader = req.headers.authorization

        if (!authHeader) {

            return res.status(401).json({
                message: "No se proporcionó un token"
            })
        }

        const [bearer, token] = authHeader.split(" ")

        if (bearer !== "Bearer" || !token) {
            return res.status(401).json({
                message: "Formato de autorización inválido"
            })
        }

        const payload = jwt.verify(token, process.env.JWT_SECRET)

        req.usuario = payload

        next()

    } catch (error) {
        return res.status(401).json({
            message: "Token inválido o expirado"
        })
    }
}

export function validateRol(roles) {
    return (req, res, next) => {
        if (!roles.includes(req.usuario.rol)) {
            return res.status(403).json({
                message: "No tenés permisos para realizar esta acción"
            })
        }

        next()
    }
}
