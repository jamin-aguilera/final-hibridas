import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router"
import { getProductoById } from "../../services/productos.service"

function DetalleProducto() {
    const { id } = useParams()
    const navigate = useNavigate()

    const [producto, setProducto] = useState(null)
    const [cargando, setCargando] = useState(true)
    const [error, setError] = useState("")

    useEffect(() => {
        async function cargarProducto() {
            try {
                const datos = await getProductoById(id)
                setProducto(datos)
            } catch (error) {
                setError(error.message)
            } finally {
                setCargando(false)
            }
        }

        cargarProducto()
    }, [id])

    if (cargando) {
        return (
            <main className="container py-5"><p>Cargando producto...</p></main>
        )
    }

    if (error || !producto) {
        return (
            <main className="container py-5">
                <div className="alert alert-danger">{error || "Producto no encontrado"}</div>
                <button className="btn btn-show" onClick={() => navigate("/productos")}>
                    Volver
                </button>
            </main>
        )
    }

    return (
        <main className="container min-vh-100 d-flex flex-column justify-content-center align-items-center py-5">
            <h1>Detalle del producto</h1>

            <div className="card mt-4" style={{ maxWidth: "400px" }}>
                <img src={`/${producto.imagen}`} className="card-img-top" alt={producto.nombre} style={{ height: "200px", objectFit: "cover" }}/>

                <div className="card-body">
                    <span className="badge text-bg-secondary mb-2">
                        {producto.categoria}
                    </span>

                    <h2 className="card-title">{producto.nombre}</h2>
                    <p className="card-text">{producto.descripcion}</p>

                    <p>${Number(producto.precio).toLocaleString("es-AR")}</p>

                    <a href={producto.link} target="_blank" rel="noreferrer" className="btn btn-show me-2">
                        Ver enlace
                    </a>

                    <button className="btn btn-edit" onClick={() => navigate("/productos")}>
                        Volver
                    </button>
                </div>
            </div>
        </main>
    )
}

export default DetalleProducto
