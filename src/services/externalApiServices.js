// guardamos las url de las api
const DUMMY_API_URL = 'https://dummyjson.com/products';
const dolarapi = `https://dolarapi.com/v1/dolares/blue`

// las funciones se llaman segun el momento en el que se necesiten ser llamadas

// se usa cuando escribimos en el buscador, filtra por query
export async function buscarProductosExternos(query){
    const response = await fetch(`${DUMMY_API_URL}/search?q=${encodeURIComponent(query)}&limit=12`)

    if(!response.ok){
        throw new Error('Producto no encontrado')
    }

    const data = await response.json() // guardamos el resultado de response

    return data.products.map((p) => ({
    external_id: String(p.id),
    titulo: p.title,
    imagen_url: p.thumbnail,
    precio_usd: Number(p.price)
}));
}

// para actualizar precio de un producto que ya estaba en la base de datos
// como ya se sabe cual es por su id, lo identificamos rapido en la API
export async function obtenerProductoExternoPorId(externalId){
    const response = await fetch(`${DUMMY_API_URL}/${externalId}`)

    if(!response.ok){
        throw new Error('Id no encontrado')
    }

    const data = await response.json() // guardamos el resultado de response

    return { 
        external_id: String(data.id),
        titulo: data.title,
        imagen_url: data.thumbnail,
        precio_usd: Number(data.price)
    }
}

// Se usa cada vez que necesitás mostrar o guardar un precio en pesos argentinos
// Te devuelve el valor numérico de data.venta (el precio al que se vende el dólar blue en ese momento) 
// para multiplicar los dólares del producto y pasarlo a ARS.
export async function obtenerCotizacionDolar(){
    const response = await fetch(dolarapi)

    if(!response.ok){
        throw new Error('Resultado erroneo')
    }

    const data = await response.json()

    return Number(data.venta)
}