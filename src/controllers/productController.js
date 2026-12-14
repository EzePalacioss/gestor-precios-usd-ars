import express from "express";
import * as productModel from "../models/productModel.js";
import * as apiServices from "../services/externalApiServices.js";

export const getCategorias = async (req, res) => {
  try {
    const response = await productModel.obtenerCategorias();
    res.status(200).json(response);
  } catch (error) {
    console.error({ error: "Error al obtener categoria" });
  }
};

export const getProductosGuardados = async (req, res) => {
  try {
    // Dispara ambas promesas en simultaneo y espera a que las dos terminen para darme resultado
    // Pide la lista de productos y pide la cotizacion actual del dolar desde la api
    const [productos, cotizacionDolar] = await Promise.all([
      productModel.obtenerProductosGuardados(),
      apiServices.obtenerCotizacionDolar(),
    ]);

    const valorDolar =
      typeof cotizacionDolar === "object"
        ? cotizacionDolar.venta
        : cotizacionDolar;

    // calculamos los precios en pesos y ganancia
    const productosEnriquecidos = productos.map((p) => {
      const precioUsd = Number(p.precio_usd_actual);
      const margenPct = Number(p.margen_ganancia_pct);

      // Precio en pesos = USD * cotización actual

      const precioArs = Number((precioUsd * valorDolar).toFixed(2));

      // Precio de venta sugerido = precio en pesos + el % de margen de su categoría

      const precioVentaArs = Number(
        (precioArs * (1 + margenPct / 100)).toFixed(2),
      );

      return {
        ...p,
        cotizacion_ars: valorDolar,
        precio_ars: precioArs,
        precio_venta_ars: precioVentaArs,
      };
    });
    res.status(200).json(productosEnriquecidos);
  } catch (error) {
    console.error("Error en getProductosGuardados:", error);
    res.status(500).json({ error: "Error al obtener los productos guardados" });
  }
};

export const buscarProductos = async (req, res) => {
  try {
    const { q } = req.query;
    if (!q || q.trim() === "")
      return res
        .status(400)
        .json({ error: "Debes enviar un término de búsqueda" });
    // q -> es lo que el usuario busca en el buscador
    const resultado = await apiServices.buscarProductosExternos(q);
    res.status(200).json(resultado);
  } catch (error) {
    res.status(500).json({ error: "Error en el servidor" });
  }
};

export const crearProducto = async (req, res) => {
  try {
    // desestructuramos para traer los datos del body
    const { external_id, titulo, imagen_url, precio_usd_actual, categoria_id } =
      req.body;
    // verificamos que esten los datos
    if (!external_id || !titulo || precio_usd_actual == null || !categoria_id) {
      return res
        .status(400)
        .json({ error: "Faltan los datos obligatorios del producto" });
    }

    // traemos la cotizacion del dolar
    const cotizacionDolar = await apiServices.obtenerCotizacionDolar();
    const valorDolar =
      typeof cotizacionDolar === "object"
        ? cotizacionDolar.venta
        : cotizacionDolar;

    // devuelve el producto nuevo con su nuevo id
    const nuevoId = await productModel.registrarProductoYRetornarId({
      external_id,
      titulo,
      imagen_url,
      precio_usd_actual,
      categoria_id,
      cotizacion_ars: valorDolar,
    });

    res
      .status(201)
      .json({ id: nuevoId, mensaje: "Producto guardado correctamente" });
  } catch (error) {
    if (error.code === "ER_DUP_ENTRY") {
      return res
        .status(409)
        .json({ error: "Este producto ya está guardado en tu lista" });
    }
    console.error("Error al crear el producto", error);
    res.status(500).json({ error: "Error al guardar el producto" });
  }
};

export const eliminarProducto = async (req, res) => {
  try {
    // /api/products/:id
    const { id } = req.params;
    const eliminado = await productModel.eliminarProductoGuardado(id);
    if (!eliminado)
      return res.status(404).json({ error: "Producto no encontrado" });
    return res.status(200).json({ mensaje: "Producto eliminado correctamente" });
  } catch (error) {
    console.error("Error al eliminar el producto", error);
    res.status(500).json({ error: "Error en el servidor" });
  }
};


export const getHistorialProducto = async(req,res)=>{
    try {
        const { id } = req.params;
        if (!id) return res.status(400).json({ error: 'Debes enviar el ID del producto' });

        const historial = await productModel.obtenerHistorialPorProducto(id);
        res.status(200).json(historial)
    } catch (error) {
        console.error('Error al obtener historial del producto:', error);
        res.status(500).json({ error: 'Error al obtener el historial del producto' });
    }
}

export const actualizarProducto = async(req,res)=>{
    try {
        const { id } = req.params;
        const { precio_usd_actual } = req.body;
        if (!id) return res.status(400).json({ error: 'Debes enviar el ID del producto' });
        if(precio_usd_actual == null) return res.status(400).json({ error: 'Debes enviar el nuevo precio en USD' });
        const cotizacionDolar = await apiServices.obtenerCotizacionDolar()
        const valorDolar =
      typeof cotizacionDolar === "object"
        ? cotizacionDolar.venta
        : cotizacionDolar;

        const actualizado = await productModel.actualizarPrecioProductoGuardado(id,precio_usd_actual, valorDolar)

        if(!actualizado) return res.status(404).json({ error: 'Producto no encontrado' });
        res.status(200).json({ mensaje: 'Precio actualizado correctamente', cotizacion_ars: valorDolar });
    } catch (error) {
        console.error('Error al actualizar el producto:', error);
        res.status(500).json({ error: 'Error al actualizar el producto' })
    }
}