export const mostrarNotificacion = (mensaje, tipo = 'ok')=>{

const notificacion = document.getElementById('notificacion')

notificacion.textContent = mensaje;
notificacion.className = `notificacion ${tipo}`

setTimeout(()=>{
notificacion.classList.add('oculto')
},3000)
}


export const renderCategorias = (categorias, selectElement) =>{
    // limpiamos el select
    selectElement.innerHTML = `<option value=""> Elegí una categoría...</option>`
    categorias.forEach(e => {
        const option = document.createElement('option')
        option.value = e.id;
        option.textContent = `${e.nombre} (+${e.margen_ganancia_pct}%)`
        selectElement.appendChild(option)
    });
}

export const renderResultadosBusqueda = (productos, contenedor) =>{
    contenedor.innerHTML = ''
    // si esta vacio, hacer ->
    if(!productos || productos.length === 0){
        contenedor.innerHTML = '<p class="mensaje-vacio">No se encontraron productos.</p>'
        return
    }
    productos.forEach(prod => {
        let card = document.createElement('article')
        card.className = 'card-producto'
        card.innerHTML = `
        <img src="${prod.imagen_url}" alt ="${prod.titulo}">
        <h3 class ="card-titulo">${prod.titulo}</h3>
        <div class="precios-box">
        <span class="precio-usd">USD: $${prod.precio_usd}</span>
        </div>
        <div class="card-acciones">
        <button type="button" class="btn btn-primary btn-sm btn-guardar" data-id="${prod.external_id}">Guardar</button>
        </div>
        `
        contenedor.appendChild(card)
    })
}

export const renderProductosGuardados = (productos, contenedor) =>{
    contenedor.innerHTML = ''
    // si esta vacio, hacer ->
    if(!productos || productos.length === 0){
        contenedor.innerHTML = '<p class="mensaje-vacio">No se encontraron productos.</p>'
        return
    }
    productos.forEach(prod => {
        let card = document.createElement('article')
        card.className = 'card-producto'
        card.innerHTML = `
        <img src="${prod.imagen_url}" alt="${prod.titulo}">
        <h3 class="card-titulo">${prod.titulo}</h3>
        <span class="card-categoria">${prod.categoria_nombre} (+${prod.margen_ganancia_pct}%)</span>
        <div class="precios-box">
        <span class="precio-usd">Precio USD: $${prod.precio_usd_actual}</span>
        <span class="precio-ars">Costo ARS: $${Number(prod.precio_ars).toLocaleString('es-AR')}</span>
        <span class="precio-venta">Venta ARS: $${Number(prod.precio_venta_ars).toLocaleString('es-AR')}</span>
        </div>
        <div class="card-acciones">
        <button type="button" class="btn btn-secondary btn-sm" data-accion="editar" data-id="${prod.id}">Editar</button>
        <button type="button" class="btn btn-primary btn-sm" data-accion="historial" data-id="${prod.id}">Historial</button>
        <button type="button" class="btn btn-danger btn-sm" data-accion="eliminar" data-id="${prod.id}">Eliminar</button>
        </div>
        `
        contenedor.appendChild(card)
    })
}

export const renderHistorial = (historial, contenedor) =>{
    contenedor.innerHTML = ''
    if(!historial || historial.length === 0){
        contenedor.innerHTML = '<p class="mensaje-vacio">No hay registros de historial para este producto</p>'
        return
    }

    const ul = document.createElement('ul')
    ul.className = 'historial-lista'

    historial.forEach((item) =>{
        const fecha = new Date(item.fecha_registro).toLocaleString('es-AR');
        const li = document.createElement('li')
        li.className= 'historial-item'
        li.innerHTML = 
        `
        <span>${fecha}</span>
      <span>USD $${item.precio_usd} — Dólar: $${Number(item.cotizacion_ars).toLocaleString('es-AR')}</span>
        `
        ul.appendChild(li)
    })
    contenedor.appendChild(ul)
}