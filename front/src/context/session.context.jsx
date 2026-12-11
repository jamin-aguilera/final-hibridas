import { createContext, useContext, useState } from "react"
import * as authService from "../services/auth.service"

const SessionContext = createContext()

export function SessionProvider ({ children }){
    const [usuario, setUsuario] = useState(() => {
        const usuarioGuardado = localStorage.getItem("usuario")
        return usuarioGuardado ? JSON.parse(usuarioGuardado) : null
    })

    async function iniciarSesion(datos){
        const respuesta = await authService.login(datos)

        localStorage.setItem("usuario", JSON.stringify(respuesta))
        setUsuario(respuesta)

        return respuesta
    }

    async function registrarse(datos) {
        return await authService.register(datos)
    }

    function cerrarSesion() {
        localStorage.removeItem("usuario")
        setUsuario(null)
    }
    return (<SessionContext.Provider value = {{usuario, iniciarSesion, registrarse, cerrarSesion}}>
        {children}
        </SessionContext.Provider>)
}

export function useSession(){
    return useContext(SessionContext)
}