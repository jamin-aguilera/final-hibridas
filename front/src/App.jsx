import { BrowserRouter, Routes, Route, Navigate } from "react-router"

import Layout from "./components/Layout"
import Login from "./pages/auth/Login"
import Register from "./pages/auth/Register"
import Productos from "./pages/productos/Productos"
import Clientes from "./pages/clientes/Clientes"
import ProtectedRoute from "./components/ProtectedRoute"
import FormularioProducto from "./pages/productos/FormularioProducto"
import DetalleProducto from "./pages/productos/DetalleProductos"
import FormularioCliente from "./pages/clientes/FormularioCliente"
import DetalleCliente from "./pages/clientes/DetalleCliente"

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Navigate to="/login" />} />

                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />

                <Route element={<ProtectedRoute />}>
                    <Route element={<Layout />}>
                        <Route path="/productos" element={<Productos />} />
                        <Route path="/productos/:id" element={<DetalleProducto />} />

                        <Route element={<ProtectedRoute rol="admin" />}>
                            <Route path="/productos/nuevo" element={<FormularioProducto />} />
                            <Route path="/productos/:id/editar" element={<FormularioProducto />} />

                            <Route path="/clientes" element={<Clientes />} />
                            <Route path="/clientes/nuevo" element={<FormularioCliente />} />
                            <Route path="/clientes/:id/editar" element={<FormularioCliente />} />
                            <Route path="/clientes/:id" element={<DetalleCliente />} />
                        </Route>
                    </Route>
                </Route>
            </Routes>
        </BrowserRouter>
    )
}

export default App
