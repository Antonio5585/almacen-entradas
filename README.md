# Almacén entradas

Abrir la app: https://antonio5585.github.io/almacen-entradas/

App de inventario para el móvil (iPhone y Android). Lee el QR y el texto de la etiqueta, pide las unidades reales, la ubicación y la fecha, y envía la lista en Excel por WhatsApp o correo.

Se puede cargar un listado de artículos en Excel (columnas Código, Descripción y Stock). Al escanear, la app busca el artículo y después exporta el listado con las cantidades contadas.

Los datos y el listado se guardan solo en cada móvil. Este repositorio no contiene inventarios ni listados: no los subas aquí, porque es público.

Al cambiar cualquier archivo, sube el número de `V` en `sw.js` para que los móviles reciban la versión nueva.

Librerías incluidas: zxing-wasm (MIT), xlsx-js-style (Apache 2.0), Tesseract.js y sus datos de idioma (Apache 2.0).
