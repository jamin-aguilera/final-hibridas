import { Navigate, Outlet } from "react-router"
import { useSession } from "../context/session.context"

export default function ProtectedRoute({ rol }) {
    const { usuario } = useSession()

    if (!usuario?.token) {
        return <Navigate to="/login" replace />
    }

    if (rol && usuario?.usuario?.rol !== rol) {
        return <Navigate to="/productos" replace />
    }

    return <Outlet />
}
