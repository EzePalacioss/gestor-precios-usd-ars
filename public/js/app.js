import * as api from "./api.js";
import * as ui from "./ui.js";

let resultadosActuales = []
let productosGuardados = []


// Header y sección de guardados
const valorDolar = document.getElementById("valor-dolar");
const contadorGuardados = document.getElementById("contador-guardados");
const listaGuardados = document.getElementById("lista-guardados");

// Buscador
const formBusqueda = document.getElementById("form-busqueda");
const inputBusqueda = document.getElementById("input-busqueda");
const selectCategoria = document.getElementById("select-categoria");
const resultadosBusqueda = document.getElementById("resultados-busqueda");

// Modal de historial
const modalHistorial = document.getElementById("modal-historial");
const contenidoHistorial = document.getElementById("contenido-historial");
const btnCerrarHistorial = document.getElementById("btn-cerrar-historial");

// Modal de edición
const modalEditar = document.getElementById("modal-editar");
const formEditarPrecio = document.getElementById("form-editar-precio");
const editarProductoId = document.getElementById("editar-producto-id");
const inputNuevoPrecio = document.getElementById("input-nuevo-precio");
const btnCerrarEditar = document.getElementById("btn-cerrar-editar");
const btnCancelarEditar = document.getElementById("btn-cancelar-editar");

const refrescarGuardados = async () => {
  // pedimos los productos guardados
   productosGuardados = await api.fetchProductosGuardados();
  await ui.renderProductosGuardados(productosGuardados, listaGuardados);
  contadorGuardados.textContent = `${productosGuardados.length} productos`;
  if (productosGuardados.length > 0) {
    const valorNumerico = Number(productosGuardados[0].cotizacion_ars);
    const valorFormateado = valorNumerico.toLocaleString("es-AR");
    valorDolar.textContent = `$${valorFormateado}`;
  } else {
    valorDolar.textContent = "N/D";
  }
};

document.addEventListener("DOMContentLoaded", async () => {
  try {
    // pedimos las categorias
    const categorias = await api.fetchCategorias();
    // para pintar las categorias
    ui.renderCategorias(categorias, selectCategoria);
    // para actualizar
    await refrescarGuardados();
  } catch (error) {
    ui.mostrarNotificacion(error.message, "error");
  }
});

formBusqueda.addEventListener("submit", async (e) => {
  e.preventDefault();
  const query = inputBusqueda.value.trim();
  if (!query) return;
  try {
    resultadosActuales = await api.fetchBuscarProductos(query);
    ui.renderResultadosBusqueda(resultadosActuales, resultadosBusqueda);
  } catch (error) {
    ui.mostrarNotificacion(error.message, "error");
  }
});

resultadosBusqueda.addEventListener("click", async (e) => {
  const btnGuardar = e.target.closest(".btn-guardar");
  if (!btnGuardar) return;

  
  let idBoton = btnGuardar.dataset.id // lee el id del boton y lo guarda
  const producto = resultadosActuales.find(prod => prod.external_id === idBoton)
  if(!producto) return;
  const categoriaId = selectCategoria.value;
  if(!categoriaId){
    ui.mostrarNotificacion('Selecciona una categoria primero', 'error')
    return
  }

  try {
    let nuevoProducto = {
    external_id: producto.external_id,
    titulo: producto.titulo,
    imagen_url: producto.imagen_url,
    precio_usd_actual: producto.precio_usd,
    categoria_id: Number(categoriaId),
}

    await api.fetchGuardarProducto(nuevoProducto)
    ui.mostrarNotificacion('Producto guardado correctamente', 'success')
    await refrescarGuardados()
  } catch (error) {
    ui.mostrarNotificacion(error.message, 'error')
  }
});

listaGuardados.addEventListener('click', async(e)=>{
    const boton = e.target.closest('[data-accion]')
    if (!boton) return
    // lee el atributo accion
    const accion = boton.dataset.accion;
    const id = Number(boton.dataset.id)

    if(accion === 'editar'){
        const producto = productosGuardados.find(prod => prod.id === id)
        if(!producto) return
        editarProductoId.value = producto.id
        inputNuevoPrecio.value = producto.precio_usd_actual
        modalEditar.showModal()
    }else if (accion === 'historial'){
        try {
            const historial = await api.fetchHistorialProducto(id)
            ui.renderHistorial(historial, contenidoHistorial)
            modalHistorial.showModal()
        } catch (error) {
            ui.mostrarNotificacion('No se pudo obtener el historial', 'error')
        }
    }else if (accion === 'eliminar'){
        if(!confirm('¿Eliminar este producto?')) return;
        try {
            await api.fetchEliminarProducto(id)
            ui.mostrarNotificacion('Producto eliminado correctamente', 'success')
            await refrescarGuardados()
        } catch (error) {
            ui.mostrarNotificacion(error.message, 'error')
        }
    }
})

formEditarPrecio.addEventListener('submit', async(e)=>{
  e.preventDefault()
  const id = Number(editarProductoId.value)
  const nuevoPrecio = parseFloat(inputNuevoPrecio.value)
  if(isNaN(nuevoPrecio) || nuevoPrecio <=0){
    ui.mostrarNotificacion('No se puede editar el precio', 'error')
    return;
  }
  try {
    await api.fetchActualizarProducto(id, nuevoPrecio)
    modalEditar.close()
    ui.mostrarNotificacion('Producto editado correctamente', 'success')
    await refrescarGuardados()
  } catch (error) {
    ui.mostrarNotificacion(error.message, 'error')
  }
})

btnCerrarHistorial.addEventListener('click', ()=>{
  modalHistorial.close()
})

btnCerrarEditar.addEventListener('click', ()=>{
  modalEditar.close()
})

btnCancelarEditar.addEventListener('click', () => modalEditar.close())