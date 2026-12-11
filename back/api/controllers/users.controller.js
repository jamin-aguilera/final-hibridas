import * as usersService from "../../services/users.service.js"

export async function registrarUsuario(req, res) {
    try {
        const { nombre, email, password } = req.body

        const usuario = await usersService.registrarUsuario({
            nombre,
            email,
            password
        })

        if (!usuario) {
            return res.status(409).json({
                message: "Ya existe un usuario con ese email"
            })
        }

        res.status(201).json(usuario)

    } catch (error) {
        console.error("Error al registrar usuario:", error)

        res.status(500).json({
            message: "No se pudo crear el usuario"
        })
    }
}

export async function loginUsuario(req, res) {
    try {
        const { email, password } = req.body

        const usuario = await usersService.loginUsuario({
            email,
            password
        })

        if (!usuario) {
            return res.status(401).json({
                message: "Email o contraseña incorrectos"
            })
        }

        res.status(200).json(usuario)

    } catch (error) {
        console.error("Error al iniciar sesión:", error)

        res.status(500).json({
            message: "No se pudo iniciar sesión"
        })
    }
}
