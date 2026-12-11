import { MongoClient } from "mongodb"
import "dotenv/config"

const MONGO_URI = process.env.MONGO_URI

if (!MONGO_URI) {
    throw new Error("Falta configurar MONGO_URI en el archivo .env")
}

const client = new MongoClient(MONGO_URI)

export const db = client.db("AH20232CP1")

export async function conectarDB() {
    await client.connect()
    console.log("Conectado a MongoDB")
}
