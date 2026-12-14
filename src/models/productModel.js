import pool from '../config/db.js';

export const obtenerCategorias = async()=>{
    const [rows] = await pool.query('SELECT * FROM categorias ORDER BY nombre ASC');
    return rows;
}

export const obtenerProductosGuardados = async()=>{
    const [rows] = await pool.query(`
        SELECT p.*,
        c.nombre AS categoria_nombre,
        c.margen_ganancia_pct
        FROM productos_guardados p
        INNER JOIN categorias c ON p.categoria_id = c.id
        ORDER BY p.creado_en DESC
        `);
        return rows;
}

export const eliminarProductoGuardado = async(id)=>{
    const [result] = await pool.query('DELETE FROM productos_guardados WHERE id = ?', [id]);
    return result.affectedRows > 0; // devuelve true si encontró y eliminó el producto, false si no lo encontró
}

//! guarda el producto y crea el primer registro en el historial y devuelve el id recien insertado
export const registrarProductoYRetornarId = async(producto)=>{
const conexion = await pool.getConnection(); // sirve para manejar la transaccion
try{
    await conexion.beginTransaction(); // sirve para iniciar la transaccion

    const [prodResult] = await conexion.query(`
        INSERT INTO productos_guardados (external_id, titulo, imagen_url, precio_usd_actual, categoria_id)
        VALUES (?, ?, ?, ?, ?)
    `, [producto.external_id, producto.titulo, producto.imagen_url, producto.precio_usd_actual, producto.categoria_id]);

    const nuevoProductoId = prodResult.insertId; // obtenemos el id del producto que acabamos de guardar

    await conexion.query(`
        INSERT INTO historial_precios (producto_id, precio_usd, cotizacion_ars)
        VALUES (?, ?, ?)
    `,[
        nuevoProductoId, 
        producto.precio_usd_actual,
        producto.cotizacion_ars
    ]);

    await conexion.commit(); // sirve para confirmar la transaccion
    return nuevoProductoId; // devolvemos el id del producto que acabamos de guardar

} catch (error){
    await conexion.rollback(); // sirve para deshacer la transaccion
    throw error; // re-lanzamos el error para que sea manejado por el llamador
} finally {
    conexion.release(); // sirve para liberar la conexion y que pueda ser usada por otro proceso
}
}

export const obtenerHistorialPorProducto = async(productoId)=>{
    const [rows] = await pool.query(`
        SELECT * FROM historial_precios
        WHERE producto_id = ?
        ORDER BY fecha_registro ASC
    `, [productoId]);
    return rows;
}

export const actualizarPrecioProductoGuardado = async(productoId, nuevoPrecioUsd, nuevaCotizacionArs)=>{
    const conexion = await pool.getConnection();
    try {
        await conexion.beginTransaction();
    const [result] = await conexion.query(` 
        UPDATE productos_guardados
        SET precio_usd_actual = ? WHERE id = ?
        `
        , [nuevoPrecioUsd, productoId]);

    await conexion.query(`
        INSERT INTO historial_precios (producto_id, precio_usd, cotizacion_ars)
        VALUES (?, ?, ?)
    `, [productoId, nuevoPrecioUsd, nuevaCotizacionArs]);

    await conexion.commit(); // sirve para confirmar la transaccion
    return result.affectedRows > 0; // devuelve true si encontró y actualizó el producto, false si no lo encontró
}catch (error) {
    await conexion.rollback();
    throw error;
} finally {
    conexion.release(); 
}
} 