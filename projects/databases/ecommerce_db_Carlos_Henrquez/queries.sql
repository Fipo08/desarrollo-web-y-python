-- Consultas para el e-commerce

-- 1. Listar todos los productos junto a su categoría.
SELECT p.id,
       p.nombre,
       p.descripcion,
       p.precio,
       c.nombre AS categoria
FROM productos p
JOIN categorias c ON c.id = p.categoria_id
ORDER BY c.nombre, p.nombre;

-- 2. Buscar productos por nombre (ejemplo: buscar "cámara").
SELECT p.id,
       p.nombre,
       p.descripcion,
       p.precio,
       c.nombre AS categoria
FROM productos p
JOIN categorias c ON c.id = p.categoria_id
WHERE p.nombre LIKE '%cámara%';

-- 3. Filtrar productos por categoría (ejemplo categoría "Electrónica").
SELECT p.id,
       p.nombre,
       p.descripcion,
       p.precio,
       c.nombre AS categoria
FROM productos p
JOIN categorias c ON c.id = p.categoria_id
WHERE c.nombre = 'Electrónica'
ORDER BY p.nombre;

-- 4. Mostrar los productos asociados a un pedido.
SELECT pd.pedido_id,
       p.nombre,
       pd.cantidad,
       pd.precio_unitario,
       pd.subtotal
FROM pedido_detalle pd
JOIN productos p ON p.id = pd.producto_id
WHERE pd.pedido_id = 1;

-- 5. Calcular el total de un pedido.
SELECT pd.pedido_id,
       u.nombre AS cliente,
       SUM(pd.subtotal) AS total_calculado
FROM pedido_detalle pd
JOIN pedidos ped ON ped.id = pd.pedido_id
JOIN usuarios u ON u.id = ped.usuario_id
WHERE pd.pedido_id = 1
GROUP BY pd.pedido_id, u.nombre;

-- 6. Identificar productos con stock bajo.
SELECT p.id,
       p.nombre,
       c.nombre AS categoria,
       s.cantidad
FROM productos p
JOIN stock s ON s.producto_id = p.id
JOIN categorias c ON c.id = p.categoria_id
WHERE s.cantidad < 5
ORDER BY s.cantidad ASC;
