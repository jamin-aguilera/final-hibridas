import { useEffect, useState } from "react"
import { getProductos, eliminarProducto } from "../../services/productos.service"
import { useNavigate } from "react-router"
import { useSession } from "../../context/session.context"

const CATEGORIAS = [
    "Anillos",
    "Collares",
    "Pulseras",
    "Aros",
    "Accesorios"
]

function Productos() {
    const [productos, setProductos] = useState([])
    const [categoria, setCategoria] = useState("")
    const [estado, setEstado] = useState("LOADING")
    const [error, setError] = useState("")
    const { usuario } = useSession()
    const esAdmin = usuario?.usuario?.rol === "admin"
    const navigate = useNavigate()


  async function handleEliminar(id) {
    const confirmar = window.confirm(
        "¿Estás seguro de que querés eliminar este producto?"
    )

    if (!confirmar) return

    try {
        await eliminarProducto(id)

        setProductos(productos =>
            productos.filter(producto => producto._id !== id)
        )
    } catch (error) {
        alert(error.message)
    }
}

    useEffect(() => {
        async function cargarProductos() {
            try {
                setEstado("LOADING")
                const datos = await getProductos(
                    categoria ? { categoria } : {}
                )
                setProductos(datos)
                setEstado("READY")
            } catch (error) {
                setError(error.message)
                setEstado("ERROR")
            }
        }

        cargarProductos()
    }, [categoria])

    if (estado === "LOADING") {
        return (
            <main className="container py-5"><p>Cargando productos...</p></main>
        )
    }

    if (estado === "ERROR") {
        return (
            <main className="container py-5">
                <div className="alert alert-danger">{error}</div>
            </main>
        )
    }

    return (
        <main className="container py-5">

            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h1>Productos</h1>
                    <p className="text-secondary">Administrá los productos de tu joyería.</p>
                </div>

                {esAdmin && (
                <button className="btn btn-show" onClick={() => navigate("/productos/nuevo")}>
                Nuevo producto
                </button>
                )}

            </div>

            <div className="d-flex flex-wrap gap-2 mb-4">
                <button className={`btn ${categoria === "" ? "btn-show" : "btn-delete"}`} onClick={() => setCategoria("")}>
                    Todos
                </button>

                {CATEGORIAS.map(cat => (
                    <button key={cat} className={`btn ${categoria === cat ? "btn-show" : "btn-delete"}`} onClick={() => setCategoria(cat)}>
                        {cat}
                    </button>
                ))}
            </div>

            {productos.length === 0 ? ( <div className="alert alert-info">No hay productos en esta categoría.</div>
            ) : (
                <section className="table-responsive">
                    <table className="table table-hover align-middle">
                        <thead className="table-light">
                            <tr>
                                <th>Imagen</th>
                                <th>Nombre</th>
                                <th>Categoría</th>
                                <th>Precio</th>
                                <th>Acciones</th>
                            </tr>
                        </thead>

                        <tbody>
                            {productos.map(producto => (
                                <tr key={producto._id}>
                                    <td>
                                        <img src={producto.imagen} alt={producto.nombre} width="60" height="60" style={{ objectFit: "cover" }}/>
                                    </td>

                                    <td>{producto.nombre}</td>
                                    <td>{producto.categoria}</td>
                                    <td>
                                        ${Number(producto.precio).toLocaleString("es-AR")}
                                    </td>

                                    <td>
                                        <button className="btn btn-sm btn-show" onClick={() => navigate(`/productos/${producto._id}`)}>
                                            Ver
                                        </button>

                                         {esAdmin && (

            <button
                className="btn btn-sm btn-edit"
                onClick={() => navigate(`/productos/${producto._id}/editar`)}
            >
                Editar
            </button>
)}
{esAdmin && (<button
                className="btn btn-sm btn-delete"
                onClick={() => handleEliminar(producto._id)}
            >
                Borrar
            </button>
        )}
            
        
    
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </section>
            )}
        </main>
    )
}

export default Productos
