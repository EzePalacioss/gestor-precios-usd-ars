CREATE DATABASE IF NOT EXISTS stock_price_tracker;
USE stock_price_tracker;

-- 1. Tabla de Categorías (con margen de ganancia sugerido)
CREATE TABLE categorias (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL UNIQUE,
    margen_ganancia_pct DECIMAL(5, 2) NOT NULL DEFAULT 20.00
);

-- 2. Tabla de Productos Guardados
CREATE TABLE productos_guardados (
    id INT AUTO_INCREMENT PRIMARY KEY,
    external_id VARCHAR(100) NOT NULL UNIQUE,
    titulo VARCHAR(255) NOT NULL,
    imagen_url TEXT,
    precio_usd_actual DECIMAL(10, 2) NOT NULL,
    precio_objetivo_usd DECIMAL(10, 2) NULL,
    categoria_id INT NOT NULL,
    creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (categoria_id) REFERENCES categorias(id)
);

-- 3. Tabla de Historial de Precios
CREATE TABLE historial_precios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    producto_id INT NOT NULL,
    precio_usd DECIMAL(10, 2) NOT NULL,
    cotizacion_ars DECIMAL(10, 2) NOT NULL,
    fecha_registro TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (producto_id) REFERENCES productos_guardados(id) ON DELETE CASCADE
);

-- Datos semilla (Seed) para probar desde el arranque
INSERT INTO categorias (nombre, margen_ganancia_pct) VALUES 
('Tecnología', 25.00),
('Hogar y Electro', 30.00),
('Indumentaria y Accesorios', 40.00);
