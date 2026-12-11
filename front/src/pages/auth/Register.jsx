import { useState } from "react"
import { useNavigate, Link } from "react-router"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useSession } from "../../context/session.context"
import { usersRegisterSchema } from "../../schemas/users"

function Register() {
    const navigate = useNavigate()
    const { registrarse } = useSession()
    const [error, setError] = useState("")

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting }
    } = useForm({ resolver: zodResolver(usersRegisterSchema) })

    async function onSubmit(datos) {
        setError("")
        try {
            await registrarse(datos)
            navigate("/login")
        } catch (error) {
            setError(error.message)
        }
    }

    return (
        <main className="container min-vh-100 d-flex justify-content-center align-items-center">
            <div className="card shadow p-4" style={{ width: "100%", maxWidth: "420px" }}>
                <h1 className="text-center mb-4">Crear cuenta</h1>

                <form onSubmit={handleSubmit(onSubmit)} noValidate>
                    <div className="mb-3">
                    <label htmlFor="nombre" className="form-label">Nombre</label>
                    <input type="text" id="nombre" className="form-control" {...register("nombre")} />
                    {errors.nombre && <p className="text-danger">{errors.nombre.message}</p>}
                    </div>

                    <div className="mb-3">
                        <label htmlFor="email" className="form-label">Correo electrónico</label>
                        <input type="email" id="email" className="form-control" {...register("email")} />
                        {errors.email && <p className="text-danger">{errors.nombre.message}</p>}
                    </div>

                    <div className="mb-3">
                        <label htmlFor="password" className="form-label">Contraseña</label>
                        <input type="password" id="password" className="form-control" {...register("password")}/>
                        {errors.password && <p className="text-danger">{errors.nombre.message}</p>}
                    </div>

                    <div className="mb-3">
                        <label htmlFor="passwordConfirm" className="form-label">Confirmar contraseña</label>
                        <input type="password" id="passwordConfirm" className="form-control" {...register("passwordConfirm")}/>
                        {errors.passwordConfirm && <p className="text-danger">{errors.nombre.message}</p>}
                    </div>

                    {error && (
                        <div className="alert alert-danger" role="alert">{error}</div>
                    )}

                    <button type="submit" className="btn btn-show w-100" disabled={isSubmitting}>
                    {isSubmitting ? "Registrando..." : "Registrarme"}
                    </button>
            
                </form>

                <p className="text-center mt-3 mb-0">¿Ya tenés una cuenta? <Link to="/login">Iniciá sesión</Link></p>
            </div>
        </main>
    )
}

export default Register
