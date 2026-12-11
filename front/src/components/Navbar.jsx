import { Link, useNavigate } from "react-router"
import { useSession } from "../context/session.context"

function Navbar() {
    const { usuario, cerrarSesion } = useSession()
    const navigate = useNavigate()
    const esAdmin = usuario?.usuario?.rol === "admin"

    function handleCerrarSesion() {
        cerrarSesion()
        navigate("/login")
    }

    return (
        <nav className="navbar navbar-expand-lg navbar-dark">
            <div className="container">
                <Link className="navbar-brand" to="/productos">Joyería Gemma</Link>

                <div className="navbar-nav ms-auto">
                <Link className="nav-link" to="/productos">Productos</Link>
                {esAdmin && (
                <Link className="nav-link" to="/clientes">Clientes</Link>
                )}

                    {usuario && (
                        <button className="btn btn-outline-light ms-lg-3" onClick={handleCerrarSesion}>
                            Cerrar sesión
                        </button>
                    )}
                </div>
            </div>
        </nav>
    )
}

export default Navbar
