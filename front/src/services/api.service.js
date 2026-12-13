const API_URL = import.meta.env.VITE_API_URL

export async function call(endpoint, method = "GET", body = undefined) {
    const usuario = JSON.parse(localStorage.getItem("usuario"))

    const headers = {}

    if (usuario?.token) {
        headers.Authorization = `Bearer ${usuario.token}`
    }

    if (body !== undefined) {
        headers["Content-Type"] = "application/json"
    }

    const response = await fetch(`${API_URL}${endpoint}`, {
        method,
        headers,
        body: body !== undefined ? JSON.stringify(body) : undefined
    })

    const data = await response.json().catch(() => null)

    if (!response.ok) {
        const mensaje =
            data?.message ||
            data?.errores?.join(". ") ||
            "Hubo un error en la solicitud."

        throw new Error(mensaje)
    }

    return data
}
