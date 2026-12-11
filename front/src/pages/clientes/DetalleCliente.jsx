import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router"
import { getClienteById } from "../../services/clientes.service"
import { getProductos } from "../../services/productos.service"

function DetalleCliente() {
    const { id } = useParams()
    const navigate = useNavigate()

    const [cliente, setCliente] = useState(null)
    const [cargando, setCargando] = useState(true)
    const [mensajeError, setMensajeError] = useState("")
    const [productos, setProductos] = useState([])

    useEffect(() => {
        async function cargarCliente() {
            try {
                const datos = await getClienteById(id)
                setCliente(datos)

                const encargos = await getProductos({ cliente_id: id })
                setProductos(encargos)
            } catch (error) {
                setMensajeError(error.message)
            } finally {
                setCargando(false)
            }
        }

        cargarCliente()
    }, [id])

    if (cargando) {
        return (
            <main className="container py-5"><p>Cargando cliente...</p></main>
        )
    }

    if (mensajeError) {
        return (
            <main className="container py-5">
                <div className="alert alert-danger">
                    {mensajeError}
                </div>
                <button className="btn btn-delete" onClick={() => navigate("/clientes")}>
                    Volver
                </button>
            </main>
        )
    }

    return (
        <main className="container py-5">
            <h1 className="text-center py-3 mb-2">Detalle del cliente</h1>

            <div className="mx-auto mb-5" style={{ maxWidth: "600px" }}>
                <div className="card shadow-sm p-4 d-flex flex-column justify-content-center align-items-center text-center cliente">
                    {cliente.foto && (
                        <img src={cliente.foto} alt={cliente.nombre} width="180" className="mb-3 rounded-circle img-cliente" style={{ height: "180px", objectFit: "cover" }}/>
                    )}
                    <h2 className="mb-2">{cliente.nombre}</h2>
                    <p className="text-secondary mb-0">{cliente.descripcion}</p>
                </div>
            </div>

            <hr className="my-4" />
            <h2 className="mb-4 text-center pt-2">Productos encargados</h2>

            {productos.length === 0 ? (
                <div className="alert alert-info text-center">Este cliente todavía no tiene productos encargados.</div>
            ) : (
                <div className="row g-4 mb-4">
                    {productos.map(producto => (
                        <div className="col-md-6 col-lg-4" key={producto._id}>
                            <div className="card h-100 shadow-sm">
                                {producto.imagen && (
                                    <img src={`/${producto.imagen}`} className="card-img-top" alt={producto.nombre}
                                        style={{ height: "180px", objectFit: "cover" }}/>)}

                                <div className="card-body d-flex flex-column">
                                    <h3 className="card-title">{producto.nombre}</h3>

                                    <p className="card-text text-secondary mb-2">{producto.categoria}</p>

                                    <p className="fw-bold fs-5 mb-3">${producto.precio}</p>

                                    <div className="mt-auto">
                                        <span className="badge">Encargado</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            <div className="d-flex justify-content-end gap-2 mt-4">
                <button className="btn btn-edit" onClick={() => navigate(`/clientes/${id}/editar`)}>
                    Editar Cliente
                </button>

                <button className="btn btn-show" onClick={() => navigate("/clientes")}>
                    Volver a clientes
                </button>
            </div>
        </main>
    )
}

export default DetalleCliente