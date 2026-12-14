# 📦 Seguimiento de Precios & Conversión USD/ARS

Aplicación web full-stack para buscar productos en tiempo real, guardarlos en una base de datos relacional, aplicar márgenes de ganancia por categoría y calcular automáticamente su precio final en Pesos Argentinos (ARS) según la cotización del dólar oficial venta, manteniendo un historial completo de variaciones de precio.

---

## ✨ Características Principales

- **Búsqueda en tiempo real:** Integración con la API externa [DummyJSON](https://dummyjson.com/) para consultar catálogo, imágenes y precios base en dólares (USD).
- **Gestión CRUD completa:** Alta, lectura, actualización de precios y baja de productos persistidos en MySQL.
- **Cálculo dinámico de precios (USD $\rightarrow$ ARS):**
  - Obtención de la cotización del dólar oficial venta.
  - Aplicación automática del porcentaje de margen de ganancia asociado a cada categoría.
- **Historial de precios:** Registro cronológico cada vez que se edita el precio en USD de un producto guardado, visualizable desde un modal dedicado.
- **Arquitectura Frontend Modular:** Separación estricta de responsabilidades en JavaScript puro (`app.js`, `api.js`, `ui.js`) mediante ES Modules nativos.

---

## 🛠️ Stack Tecnológico

- **Frontend:** HTML5, CSS3, JavaScript (ES6+ / ES Modules), Fetch API.
- **Backend:** Node.js, Express.js.
- **Base de Datos:** MySQL.
- **APIs Externas:** DummyJSON (catálogo de productos) y API de cotización del dólar (ARS).

---

## 📂 Estructura del Proyecto

```text
├── public/
│   ├── index.html          # Estructura principal y modales (<dialog>)
│   ├── css/
│   │   └── styles.css      # Estilos de tarjetas, grilla y notificaciones
│   └── js/
│       ├── app.js          # Estado global, eventos del DOM y control de flujo
│       ├── api.js          # Capa de comunicación con los endpoints REST
│       └── ui.js           # Renderizado dinámico del DOM y alertas visuales
├── src/                    # (o carpeta del servidor Express)
│   ├── config/             # Conexión a MySQL
│   ├── controllers/        # Lógica de negocio y consultas SQL
│   └── routes/             # Definición de rutas /api/*
├── .env.example            # Plantilla de variables de entorno
├── .gitignore
├── package.json
└── README.md
```

---

## 🚀 Instalación y Puesta en Marcha

### 1. Prerrequisitos
- [Node.js](https://nodejs.org/) (v18 o superior)
- [MySQL](https://www.mysql.com/) (v8.0 o superior)

### 2. Clonar el repositorio e instalar dependencias
```bash
git clone https://github.com/tu-usuario/tu-repositorio.git
cd tu-repositorio
npm install
```

### 3. Configurar variables de entorno
Creá un archivo `.env` en la raíz del proyecto tomando como referencia `.env.example`:

```env
PORT=3000
DB_HOST=localhost
DB_USER=tu_usuario_mysql
DB_PASSWORD=tu_password_mysql
DB_NAME=nombre_base_datos
```

### 4. Configurar la Base de Datos
Ejecutá el script SQL de creación de tablas en tu instancia de MySQL para generar las entidades principales (`categorias`, `productos` e `historial_precios`) y cargá las categorías iniciales con sus respectivos márgenes de ganancia.

### 5. Iniciar el servidor
```bash
# Modo desarrollo
npm run dev

# Modo producción
npm start
```
Luego abrí tu navegador en `http://localhost:3000`.

---

## 🔌 Endpoints de la API

| Método | Ruta | Descripción |
| :--- | :--- | :--- |
| `GET` | `/api/categories` | Obtiene el listado de categorías y sus márgenes de ganancia (`%`). |
| `GET` | `/api/search?q={query}` | Busca productos en DummyJSON y normaliza los campos. |
| `GET` | `/api/products` | Lista todos los productos guardados con su categoría y precio calculado en ARS. |
| `POST` | `/api/products` | Guarda un nuevo producto asociado a una categoría. |
| `PUT` | `/api/products/:id` | Actualiza el precio en USD de un producto y registra el cambio en el historial. |
| `DELETE` | `/api/products/:id` | Elimina un producto guardado de la base de datos. |
| `GET` | `/api/products/:id/history` | Devuelve el historial de precios registrados para un producto. |

---

## 📄 Licencia

Este proyecto fue desarrollado con fines educativos y de portfolio. Podés utilizarlo y adaptarlo libremente.