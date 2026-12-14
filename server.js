import 'dotenv/config' // - para leer el archivo secreto
import express from 'express'
import productRoutes from './src/routes/productRoutes.js'
import  path  from 'path'
import cors from 'cors'
import { testConnection } from './src/config/db.js';

const app = express();
const PORT = process.env.PORT || 3000;

//! middlewares

app.use(express.json()) // para leer los archivos del body en json
app.use(express.static(path.join(import.meta.dirname, 'public'))) // para servir a la carpeta public
app.use(cors())

// derivamos cualquier peticion a product routes
app.use('/api/products', productRoutes)

//! encendemos el server
if(process.env.NODE_ENV !== 'production'){
    app.listen(PORT, async()=>{
        console.log(`Servidor corriendo en http://localhost:${PORT}`);
        await testConnection()
    })
}

export default app;
