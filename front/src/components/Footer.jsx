import { Link } from "react-router"

function Footer() {
    return (
        <footer className="border-top mt-auto pt-5 pb-4 footer">
            <div className="container">
                <div className="row g-4 justify-content-between">
                    <div className="col-md-5 col-lg-4">
                        <h2 className="fw-bold mb-2">Joyería Gemma</h2>
                        <p className="small mb-0">
                            Piezas diseñadas con detalle, administración de catálogo y seguimiento de encargos de clientes.
                        </p>
                    </div>

                    <div className="col-6 col-md-3 col-lg-2">
                        <h2 className="fw-semibold mb-3">Navegación</h2>
                        <ul className="list-unstyled d-flex flex-column gap-2 text-secondary small mb-0">
                            <li>
                                <Link to="/productos" className="text-decoration-none">
                                    Productos
                                </Link>
                            </li>
                            <li>
                                <Link to="/productos/nuevo" className="text-decoration-none">
                                    Nuevo producto
                                </Link>
                            </li>
                            <li>
                                <Link to="/clientes" className="text-decoration-none">
                                    Clientes
                                </Link>
                            </li>
                        </ul>
                    </div>

                    <div className="col-6 col-md-4 col-lg-3">
                        <h2 className="fw-semibold mb-3">Contacto</h2>
                        <ul className="list-unstyled d-flex flex-column gap-2 small mb-0">
                            <li>Buenos Aires, Argentina</li>
                            <li>contacto@joyeria.com</li>
                        </ul>
                    </div>
                </div>

                <hr className="my-4" />

                <div className="d-flex flex-column flex-sm-row justify-content-between align-items-center gap-2 small">
                    <span>© 2026 Joyería Gemma. Todos los derechos reservados.</span>
                    <span>Panel de gestión</span>
                </div>
            </div>
        </footer>
    )
}

export default Footer