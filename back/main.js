import express from "express"
import productosApiRoute from "./api/routes/productos.route.js"
import clientesApiRoute from "./api/routes/clientes.route.js"
import usersApiRoute from "./api/routes/users.route.js"
import { conectarDB } from "./config/db.js"
import cors from "cors"

const app = express()
app.use(cors())

app.use(express.urlencoded({ extended: true }))
app.use(express.json())

app.use(usersApiRoute) 
app.use(productosApiRoute)  
app.use(clientesApiRoute)  




async function iniciarServidor(){
    try{
        await conectarDB()

        app.listen(3333, () => {
            console.log("Funcionando... en http://localhost:3333")
        })
            
    }catch(error){
        console.error("Error al querer iniciar el servidor:", error)
    }
}
iniciarServidor()