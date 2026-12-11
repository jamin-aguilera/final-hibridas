import { z } from "zod"

export const clientesSchema = z.object({
    nombre: z.string("El nombre es obligatorio")
        .min(3, "El nombre debe tener como mínimo 3 caracteres"),

    foto: z.string()
        .url("La foto debe tener una URL válida")
        .optional(),

    descripcion: z.string("La descripción es obligatoria")
        .min(5, "La descripción debe tener como mínimo 5 caracteres")
})
