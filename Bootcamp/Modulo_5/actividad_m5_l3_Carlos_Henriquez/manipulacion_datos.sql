-- manipulacion_datos.sql
-- Autor: Carlos Felipe Henríquez Ancavil

-- 1. Inserción de datos (INSERT)

-- Como mi tabla no usa SERIAL, inserto los IDs manualmente (5, 6 y 7) para que no choquen con los clientes que ya tengo (1 al 4).
INSERT INTO clientes (id, nombre, ciudad) VALUES
(6, 'Juan Perez', 'Santiago'),
(7, 'Maria Gonzalez', 'Valparaíso'),
(8, 'Javiera Silva', 'Concepción');

-- Inserto 5 pedidos asociándolos a los clientes nuevos que acabo de crear.
-- Uso IDs desde el 201 para los pedidos y omito la columna "fecha" para calzar con mi estructura actual.
INSERT INTO pedidos (id, cliente_id, total) VALUES
(201, 6, 15000.50),
(202, 6, 5000.00),
(203, 7, 32000.75),
(204, 7, 12500.00),
(205, 8, 45000.90);

-- 2. Actualización de datos (UPDATE)

-- Cambio la ciudad del cliente con id = 2 (Luis Muñoz) a "Viña del Mar".
UPDATE clientes
SET ciudad = 'Viña del Mar'
WHERE id = 2;

-- Modifico el total de un pedido existente. En este caso el pedido 101 de Ana Pérez.
UPDATE pedidos
SET total = 18000.00
WHERE id = 101;

-- 3. Eliminación de datos (DELETE)

-- Elimino un pedido por su id. En este caso el pedido que acabo de crear con id = 205.
DELETE FROM pedidos
WHERE id = 205;

-- Intento eliminar un cliente que tiene pedidos asociados, por ejemplo, Ana Pérez (id = 1).
-- Esto va a fallar por la restricción de llave foránea (integridad referencial) que vincula los pedidos con los clientes.
-- Documento el resultado que obtuve al ejecutarlo: 
-- "ERROR: update or delete on table 'clientes' violates foreign key constraint..."
-- DELETE FROM clientes WHERE id = 1;