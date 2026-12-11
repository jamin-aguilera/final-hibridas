import { useState } from "react"
import { useNavigate, Link } from "react-router"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useSession } from "../../context/session.context"
import { usersLoginSchema } from "../../schemas/users" 

function Login() {
    const navigate = useNavigate()
    const { iniciarSesion } = useSession()
    const [error, setError] = useState("")

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting }
    } = useForm({ resolver: zodResolver(usersLoginSchema) })

    async function onSubmit(datos) {
        setError("")
        try {
            await iniciarSesion(datos)
            navigate("/productos")
        } catch (error) {
            setError(error.message)
        }
    }

    return (
        <main className="container min-vh-100 d-flex justify-content-center align-items-center">
            <div className="card shadow p-4" style={{ width: "100%", maxWidth: "420px" }}>
                <h1 className="text-center mb-4">Iniciar sesión</h1>

                <form onSubmit={handleSubmit(onSubmit)} noValidate>
                    <div className="mb-3">
                        <label htmlFor="email" className="form-label">Correo electrónico</label>
                        <input type="email" id="email" className="form-control" {...register("email")} />
                        {errors.email && <p className="text-danger">{errors.email.message}</p>}
                    </div>

                    <div className="mb-3">
                    <label htmlFor="password" className="form-label">Contraseña</label>
                    <input type="password" id="password" className="form-control" {...register("password")} />
                    {errors.password && <p className="text-danger">{errors.password.message}</p>}
                    </div>

                    {error && (
                        <div className="alert alert-danger" role="alert">
                            {error}
                        </div>
                    )}

                    <button type="submit" className="btn btn-show w-100" disabled={isSubmitting}>
                    {isSubmitting ? "Ingresando..." : "Ingresar"}
                    </button>
                </form>

                <p className="text-center mt-3 mb-0">¿No tenés una cuenta? <Link to="/register">Registrate</Link></p>
            </div>
        </main>
    )
}

export default Login
