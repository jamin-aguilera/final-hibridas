
import { useEffect, useState } from "react"
import { useNavigate } from "react-router"
import { getClientes, eliminarCliente } from "../../services/clientes.service"
import { getProductos } from "../../services/productos.service"

function Clientes() {
    const [clientes, setClientes] = useState([])
    const [estado, setEstado] = useState("LOADING")
    const [error, setError] = useState("")
    const [productos, setProductos] = useState([])
    const navigate = useNavigate()

  useEffect(() => {
    async function cargarDatos() {
        try {
            const [datosClientes, datosProductos] = await Promise.all([
                getClientes(),
                getProductos()
            ])
            setClientes(datosClientes)
            setProductos(datosProductos)
            setEstado("READY")
        } catch (error) {
            setError(error.message)
            setEstado("ERROR")
        }
    }

    cargarDatos()
}, [])

    async function handleEliminar(id) {
        const confirmar = window.confirm("¿Estás seguro de que querés eliminar este cliente?")

        if (!confirmar) return
        try {
            await eliminarCliente(id)

            setClientes(clientes =>
                clientes.filter(cliente => cliente._id !== id)
            )
        } catch (error) {
            alert(error.message)
        }
    }

    if (estado === "LOADING") {
        return (
            <main className="container py-5"><p>Cargando clientes...</p></main>
        )
    }

    if (estado === "ERROR") {
        return (
            <main className="container py-5"><div className="alert alert-danger">{error}</div></main>
        )
    }

    return (
        <main className="container py-5">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h1>Clientes</h1>
                    <p className="text-secondary">Administrá los clientes de tu joyería.</p>
                </div>

                <button className="btn btn-show" onClick={() => navigate("/clientes/nuevo")}>
                    Nuevo cliente
                </button>
            </div>

            {clientes.length === 0 ? (
                <div className="alert alert-info">Todavía no hay clientes registrados.</div>
            ) : (
                <div className="table-responsive">
                    <table className="table table-hover align-middle">
                        <thead className="table-light">
                            <tr>
                                <th>Foto</th>
                                <th>Nombre</th>
                                <th>Descripción</th>
                                <th>Encargos</th>
                                <th>Acciones</th>
                            </tr>
                        </thead>

                        <tbody>
                            {clientes.map(cliente => (
                                <tr key={cliente._id}>
                                    <td>
                                        {cliente.foto ? (
                                            <img src={cliente.foto} alt={cliente.nombre} width="55" height="55" style={{ objectFit: "cover" }}/>
                                        ) : (
                                            "Sin foto"
                                        )}
                                    </td>

                                    <td>{cliente.nombre}</td>
                                    <td>{cliente.descripcion}</td>

                                    <td>
                                        {productos.filter( producto => producto.cliente_id?.toString() === cliente._id.toString()).length} productos
                                    </td>

                                    <td>
                                        <button className="btn btn-sm btn-show" onClick={() => navigate(`/clientes/${cliente._id}`)}>
                                            Ver
                                        </button>

                                        <button className="btn btn-sm btn-edit" onClick={() => navigate(`/clientes/${cliente._id}/editar`)}>
                                            Editar
                                        </button>

                                        <button className="btn btn-sm btn-delete" onClick={() => handleEliminar(cliente._id)}>
                                            Borrar
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </main>
    )
}

export default Clientes
