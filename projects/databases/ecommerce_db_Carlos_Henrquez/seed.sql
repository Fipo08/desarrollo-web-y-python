-- Datos de ejemplo para el e-commerce

INSERT INTO categorias (nombre, descripcion) VALUES
('Electrónica', 'Dispositivos electrónicos y gadgets.'),
('Hogar', 'Artículos para el hogar y decoración.'),
('Moda', 'Ropa, accesorios y complementos.');

INSERT INTO usuarios (nombre, email, contrasena, rol) VALUES
('Ana Martínez', 'ana@tienda.com', 'admin123', 'administrador'),
('Carlos Pérez', 'carlos@cliente.com', 'cliente1', 'cliente'),
('Laura Gómez', 'laura@cliente.com', 'cliente2', 'cliente'),
('Marta Díaz', 'marta@cliente.com', 'cliente3', 'cliente'),
('Sergio Ruiz', 'sergio@cliente.com', 'cliente4', 'cliente');

INSERT INTO productos (nombre, descripcion, precio, categoria_id) VALUES
('Laptop Ultra', 'Laptop de 15 pulgadas con 16GB RAM y SSD 512GB.', 799000.00, 1),
('Smartphone X', 'Teléfono inteligente con cámara triple y 128GB.', 399000.00, 1),
('Cafetera Express', 'Cafetera de cápsulas con sistema automático.', 24990.00, 2),
('Auriculares Wireless', 'Auriculares bluetooth con cancelación de ruido.', 89990.00, 1),
('Mesa de Centro', 'Mesa de centro moderna de madera y metal.', 120000.00, 2),
('Colcha King Size', 'Colcha suave para cama king size.', 39990.00, 2),
('Jeans Clásicos', 'Jeans azul oscuro para uso diario.', 29990.00, 3),
('Camiseta Deportiva', 'Camiseta transpirable para entrenamiento.', 14990.00, 3),
('Cartera de Cuero', 'Cartera de cuero genuino con compartimentos.', 24990.00, 3),
('Lámpara de Pie', 'Lámpara LED para sala de estar.', 34990.00, 2);

INSERT INTO stock (producto_id, cantidad) VALUES
(1, 5),
(2, 3),
(3, 20),
(4, 8),
(5, 15),
(6, 2),
(7, 10),
(8, 12),
(9, 1),
(10, 9);

INSERT INTO pedidos (usuario_id, fecha, estado, total) VALUES
(2, '2026-05-01', 'COMPLETADO', 824990.00),
(3, '2026-05-03', 'COMPLETADO', 489980.00),
(1, '2026-05-05', 'COMPLETADO', 179980.00);

INSERT INTO pedido_detalle (pedido_id, producto_id, cantidad, precio_unitario, subtotal) VALUES
(1, 1, 1, 799000.00, 799000.00),
(1, 3, 2, 24990.00, 49980.00),
(2, 2, 1, 399000.00, 399000.00),
(2, 6, 1, 39990.00, 39990.00),
(2, 9, 1, 24990.00, 24990.00),
(3, 4, 2, 89990.00, 179980.00);

ALTER TABLE categorias AUTO_INCREMENT = 4;
ALTER TABLE usuarios AUTO_INCREMENT = 6;
ALTER TABLE productos AUTO_INCREMENT = 11;
ALTER TABLE pedidos AUTO_INCREMENT = 4;
ALTER TABLE pedido_detalle AUTO_INCREMENT = 6;
