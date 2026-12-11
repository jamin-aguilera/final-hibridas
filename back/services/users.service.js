import { ObjectId } from "mongodb"
import { db } from "../config/db.js"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import "dotenv/config"

export async function registrarUsuario(usuario) {
    const email = usuario.email.toLowerCase().trim()

    const existe = await db.collection("usuarios").findOne({ email })

    if (existe) return false

    const passwordHash = await bcrypt.hash(usuario.password, 10)

    const nuevoUsuario = {
        nombre: usuario.nombre,
        email,
        password: passwordHash,
        rol : "usuario"
    }

    const resultado = await db.collection("usuarios").insertOne(nuevoUsuario)

    return {
        _id: resultado.insertedId,
        nombre: nuevoUsuario.nombre,
        email: nuevoUsuario.email
    }
}

export async function loginUsuario(usuario) {
    const email = usuario.email.toLowerCase().trim()

    const usuarioDB = await db.collection("usuarios").findOne({ email })

    if (!usuarioDB) return false

    const passwordValida = await bcrypt.compare(
        usuario.password,
        usuarioDB.password
    )

    if (!passwordValida) return false

    const payload = {
        id: usuarioDB._id.toString(),
        nombre: usuarioDB.nombre,
        email: usuarioDB.email,
        rol: usuarioDB.rol ?? "usuario"
    }

    const token = jwt.sign(payload, process.env.JWT_SECRET, {
        expiresIn: "2h"
    })

    return {
        usuario: {
            _id: usuarioDB._id,
            nombre: usuarioDB.nombre,
            email: usuarioDB.email,
            rol: usuarioDB.rol ?? "usuario"
        },
        token
    }
}
