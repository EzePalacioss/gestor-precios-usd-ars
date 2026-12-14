const API_URL = "/api/products";

// funciones de lectura //
export const fetchCategorias = async () => {
  const respuesta = await fetch(`${API_URL}/categories`);
  const datos = await respuesta.json();

  if (!respuesta.ok) {
    throw new Error(datos.error || "Error al obtener las categorias");
  }
  return datos;
};

export const fetchProductosGuardados = async () => {
  const respuesta = await fetch(`${API_URL}`);
  const datos = await respuesta.json();

  if (!respuesta.ok) {
    throw new Error(datos.error || "Error al obtener los productos guardados");
  }

  return datos;
};

export const fetchBuscarProductos = async (query) => {
  const respuesta = await fetch(
    `${API_URL}/search?q=${encodeURIComponent(query)}`,
  );
  const datos = await respuesta.json();

  if (!respuesta.ok) {
    throw new Error(datos.error || "Error al buscar el producto");
  }

  return datos;
};

export const fetchHistorialProducto = async (id) => {
  const respuesta = await fetch(`${API_URL}/${id}/history`);
  const datos = await respuesta.json();

  if (!respuesta.ok) {
    throw new Error(datos.error || "Error al encontrar el producto");
  }

  return datos;
};

// Funciones con metodos: Crear, Actualizar y Eliminar //
export const fetchGuardarProducto = async (producto) => {
  const respuesta = await fetch(`${API_URL}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(producto),
  });

  const datos = await respuesta.json();

  if (!respuesta.ok) {
    throw new Error(datos.error || "Error al crear el producto");
  }

  return datos;
};

export const fetchActualizarProducto = async(id, precioUsd)=>{
    const respuesta = await fetch(`${API_URL}/${id}`,{
        method: 'PUT',
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({precio_usd_actual: precioUsd})
    })

    const datos = await respuesta.json()

    if (!respuesta.ok) {
    throw new Error(datos.error || "Error al actualizar el producto");
  }

  return datos;

}

export const fetchEliminarProducto = async(id) =>{
    const respuesta = await fetch(`${API_URL}/${id}`,{
        method: 'DELETE',
    })
    const datos = await respuesta.json()
    if (!respuesta.ok) {
    throw new Error(datos.error || "Error al eliminar el producto");
  }
  return datos; 
}