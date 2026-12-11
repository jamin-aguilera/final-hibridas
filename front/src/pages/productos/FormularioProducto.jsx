import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { crearProducto, getProductoById, editarProducto } from "../../services/productos.service"
import { getClientes } from "../../services/clientes.service"

const productoSchema = z.object({
    nombre: z.string().min(3, "El nombre debe tener al menos 3 caracteres"),
    descripcion: z.string().min(10, "La descripción debe tener al menos 10 caracteres"),
    precio: z.coerce.number().positive("El precio debe ser mayor a cero"),
    categoria: z.string().min(1, "Seleccioná una categoría"),
    cliente_id: z.string().optional(),
    imagen: z.string().min(1, "La imagen es obligatoria"),
    link: z.url("Ingresá una URL válida")
})

const CATEGORIAS = [
    "Anillos",
    "Collares",
    "Pulseras",
    "Aros",
    "Accesorios"
]

function FormularioProducto() {
    const navigate = useNavigate()
    const { id } = useParams()
    const [cargando, setCargando] = useState(Boolean(id))
    const [mensajeError, setMensajeError] = useState("")
    const [clientes, setClientes] = useState([]) 

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting }
    } = useForm({
        resolver: zodResolver(productoSchema)
    })

    useEffect(() => {
        if (!id) return

        async function cargarProducto() {
            try {
                const producto = await getProductoById(id)
                reset(producto)
            } catch (error) {
                setMensajeError(error.message)
            } finally {
                setCargando(false)
            }
        }

        cargarProducto()
    }, [id, reset])
    useEffect(() => {
    async function cargarClientes() {
        try {
            const datos = await getClientes()
            setClientes(datos)
        } catch (error) {
            setMensajeError(error.message)
        }
    }

    cargarClientes()
}, [])

    async function onSubmit(datos) {
        try {
            setMensajeError("")
            const productoFinal = { ...datos }

        if (!productoFinal.cliente_id) {
            delete productoFinal.cliente_id
            }
        if (id) {
            await editarProducto(id, productoFinal)
            } else {
            await crearProducto(productoFinal)
            }

        navigate("/productos")} catch (error) {
            setMensajeError(error.message)
        }
    }

    if (cargando) {
        return (
            <main className="container py-5"><p>Cargando producto...</p></main>
        )
    }

    return (
        <main className="container py-5">
            <div className="mx-auto w-100" style={{ maxWidth: "700px" }}>
                <div className="card shadow-sm p-4">
                    <h1>{id ? "Editar producto" : "Nuevo producto"}</h1>
                    <p>Completá los datos del producto.</p>

                    {mensajeError && (
                        <div className="alert alert-danger">{mensajeError}</div>
                    )}

                    <form onSubmit={handleSubmit(onSubmit)}>
                        <div className="mb-3">
                            <label className="form-label">Nombre</label>
                            <input className="form-control" type="text" {...register("nombre")}/>
                            {errors.nombre && (
                                <p className="text-danger">{errors.nombre.message}</p>
                            )}
                        </div>

                        <div className="mb-3">
                            <label className="form-label">Descripción</label>
                            <textarea className="form-control" {...register("descripcion")}/>
                            {errors.descripcion && (
                                <p className="text-danger">{errors.descripcion.message}</p>
                            )}
                        </div>

                        <div className="mb-3">
                            <label className="form-label">Precio</label>
                            <input className="form-control" type="number" step="any" {...register("precio")}/>
                            {errors.precio && (
                                <p className="text-danger">{errors.precio.message}</p>
                            )}
                        </div>

                        <div className="mb-3">
                            <label className="form-label">Categoría</label>
                            <select className="form-select" {...register("categoria")}>
                                <option value="">Seleccioná una categoría</option>
                                {CATEGORIAS.map(categoria => (
                                    <option key={categoria} value={categoria}>
                                        {categoria}
                                    </option>
                                ))}
                            </select>
                            {errors.categoria && (
                                <p className="text-danger">{errors.categoria.message}</p>
                            )}
                        </div>
                        <div className="mb-3">
                            <label className="form-label">Cliente asociado</label>

                            <select className="form-select" {...register("cliente_id")}>
                                <option value="">Sin cliente asociado</option>
                                {clientes.map(cliente => (
                                    <option key={cliente._id} value={cliente._id}>{cliente.nombre}</option>
                                ))}
                            </select>
                        </div>
                        <div className="mb-3">
                            <label className="form-label">Imagen</label>
                            <input className="form-control" type="text" {...register("imagen")}/>
                            {errors.imagen && (
                                <p className="text-danger">{errors.imagen.message}</p>
                            )}
                        </div>

                        <div className="mb-3">
                            <label className="form-label">Link del producto</label>
                            <input className="form-control" type="url" {...register("link")}/>
                            {errors.link && (
                                <p className="text-danger">{errors.link.message}</p>
                            )}
                        </div>

                        <div className="d-flex justify-content-end gap-2 mt-4">
                            <button className="btn btn-show" type="submit" disabled={isSubmitting}>
                                {isSubmitting ? "Guardando..." : id ? "Guardar cambios" : "Guardar producto"}
                            </button>

                            <button className="btn btn-delete" type="button" onClick={() => navigate("/productos")}>
                                Cancelar
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </main>
    )
}

export default FormularioProducto