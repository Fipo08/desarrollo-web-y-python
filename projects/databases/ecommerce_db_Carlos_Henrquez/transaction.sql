##Carlos Felipe Henriquez ##

DELIMITER $$
DROP PROCEDURE IF EXISTS registrar_compra$$
CREATE PROCEDURE registrar_compra(
    IN p_usuario_id INT,
    IN p_producto1 INT,
    IN p_cantidad1 INT,
    IN p_producto2 INT,
    IN p_cantidad2 INT
)
BEGIN
    DECLARE v_orden_id INT;
    DECLARE v_total DECIMAL(10,2);
    DECLARE v_precio1 DECIMAL(10,2);
    DECLARE v_precio2 DECIMAL(10,2);

    START TRANSACTION;

    INSERT INTO pedidos (usuario_id, fecha, estado, total)
    VALUES (p_usuario_id, CURRENT_DATE(), 'CREADO', 0.00);
    SET v_orden_id = LAST_INSERT_ID();

    SELECT precio INTO v_precio1 FROM productos WHERE id = p_producto1;
    SELECT precio INTO v_precio2 FROM productos WHERE id = p_producto2;

    INSERT INTO pedido_detalle (pedido_id, producto_id, cantidad, precio_unitario, subtotal)
    VALUES
        (v_orden_id, p_producto1, p_cantidad1, v_precio1, v_precio1 * p_cantidad1),
        (v_orden_id, p_producto2, p_cantidad2, v_precio2, v_precio2 * p_cantidad2);

    UPDATE stock
    SET cantidad = cantidad - p_cantidad1
    WHERE producto_id = p_producto1 AND cantidad >= p_cantidad1;
    IF ROW_COUNT() = 0 THEN
        ROLLBACK;
        SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'Stock insuficiente para producto 1';
    END IF;

    UPDATE stock
    SET cantidad = cantidad - p_cantidad2
    WHERE producto_id = p_producto2 AND cantidad >= p_cantidad2;
    IF ROW_COUNT() = 0 THEN
        ROLLBACK;
        SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'Stock insuficiente para producto 2';
    END IF;

    SELECT SUM(subtotal) INTO v_total
    FROM pedido_detalle
    WHERE pedido_id = v_orden_id;

    UPDATE pedidos
    SET total = v_total
    WHERE id = v_orden_id;

    COMMIT;

    SELECT v_orden_id AS orden_id, v_total AS total_compra;
END$$
DELIMITER ;

CALL registrar_compra(5, 5, 1, 7, 2);
