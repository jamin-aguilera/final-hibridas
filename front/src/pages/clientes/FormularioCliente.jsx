import { useEffect, useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { useNavigate, useParams } from "react-router"
import { getClienteById, crearCliente, editarCliente } from "../../services/clientes.service"

const clienteSchema = z.object({
    nombre: z.string()
        .min(3, "El nombre debe tener como mínimo 3 caracteres"),
    foto: z.string()
        .url("La foto debe tener una URL válida")
        .or(z.literal("")),
    descripcion: z.string()
        .min(5, "La descripción debe tener como mínimo 5 caracteres")
})

function FormularioCliente() {
    const { id } = useParams()
    const navigate = useNavigate()

    const [cargando, setCargando] = useState(Boolean(id))
    const [mensajeError, setMensajeError] = useState("")

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting }
    } = useForm({
        resolver: zodResolver(clienteSchema),
        defaultValues: {
            nombre: "",
            foto: "",
            descripcion: ""
        }
    })

    useEffect(() => {
        if (!id) return

        async function cargarCliente() {
            try {
                const cliente = await getClienteById(id)

                reset({
                    nombre: cliente.nombre,
                    foto: cliente.foto || "",
                    descripcion: cliente.descripcion
                })
            } catch (error) {
                setMensajeError(error.message)
            } finally {
                setCargando(false)
            }
        }

        cargarCliente()
    }, [id, reset])

    async function onSubmit(datos) {
        try {
            setMensajeError("")

            const clienteFinal = { ...datos }

            if (!clienteFinal.foto) {
                delete clienteFinal.foto
            }

            if (id) {
                await editarCliente(id, clienteFinal)
            } else {
                await crearCliente(clienteFinal)
            }

            navigate("/clientes")
        } catch (error) {
            setMensajeError(error.message)
        }
    }

    if (cargando) {
        return (
            <main className="container py-5"><p>Cargando cliente...</p></main>
        )
    }

    return (
        <main className="container py-5">
            <div className="mx-auto w-100" style={{ maxWidth: "700px" }}>
                <div className="card shadow-sm p-4">
                    <h1>{id ? "Editar cliente" : "Nuevo cliente"}</h1>
                    <p>Completá los datos del cliente.</p>

                    {mensajeError && (
                        <div className="alert alert-danger">{mensajeError}</div>
                    )}

                    <form onSubmit={handleSubmit(onSubmit)}>
                        <div className="mb-3">
                            <label className="form-label">Nombre</label>
                            <input type="text" className="form-control" {...register("nombre")}/>
                            {errors.nombre && (
                                <p className="text-danger">{errors.nombre.message}</p>
                            )}
                        </div>

                        <div className="mb-3">
                            <label className="form-label">URL de la foto</label>
                            <input type="text" className="form-control" {...register("foto")}/>
                            {errors.foto && (
                                <p className="text-danger">{errors.foto.message}</p>
                            )}
                        </div>

                        <div className="mb-3">
                            <label className="form-label">Descripción</label>
                            <textarea className="form-control" rows="4" {...register("descripcion")}/>
                            {errors.descripcion && (
                                <p className="text-danger">{errors.descripcion.message}</p>
                            )}
                        </div>

                        <div className="d-flex justify-content-end gap-2 mt-4">
                            <button type="submit" className="btn btn-show" disabled={isSubmitting}>
                                {isSubmitting ? "Guardando..." : id ? "Guardar cambios" : "Crear cliente"}
                            </button>

                            <button type="button" className="btn btn-delete" onClick={() => navigate("/clientes")}>
                                Cancelar
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </main>
    )
}

export default FormularioCliente