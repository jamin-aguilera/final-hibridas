import { z } from "zod"

export const productosSchema = z.object({
    nombre: z.string("El nombre es obligatorio")
        .min(3, "El nombre debe tener como mínimo 3 caracteres"),

    descripcion: z.string("La descripción es obligatoria")
        .min(10, "La descripción debe tener como mínimo 10 caracteres"),

    precio: z.coerce.number("El precio debe ser un número")
        .positive("El precio debe ser mayor a cero"),

    categoria: z.string("La categoría es obligatoria")
        .min(1, "La categoría es obligatoria"),

    imagen: z.string("La imagen es obligatoria")
        .min(1, "La ruta de imagen es obligatoria"),

    link: z.string("El link es obligatorio")
        .url("El link debe ser una URL válida"),

    id: z.coerce.number().optional(),

    cliente_id: z.string()
        .regex(/^[a-f\d]{24}$/i, "El ID del cliente no es válido")
        .optional()
})
