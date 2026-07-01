##Carlos Felipe Henriquez##
# E-commerce Relacional #
## Descripción general
Este proyecto contiene la base de datos relacional para un e-commerce. Incluye tablas para:
- `usuarios`
- `categorias`
- `productos`
- `stock`
- `pedidos`
- `pedido_detalle`

El modelo permite asociar pedidos a usuarios, clasificar productos por categoría, registrar el detalle de cada pedido y controlar la disponibilidad de stock. El campo `rol` distingue usuarios administradores de clientes.

## Archivos incluidos
- `schema.sql`: definición del esquema relacional con llaves primarias, foráneas y restricciones.
- `seed.sql`: datos de ejemplo con categorías, productos, usuarios, stock y pedidos.
- `queries.sql`: consultas SQL solicitadas.
- `transaction.sql`: operación transaccional para registrar una compra y actualizar el stock.
- `diagrama_er.md`: diagrama ER en formato Mermaid.

## Orden de ejecución
1. Crear el esquema:
   ```bash
   mysql -u usuario -p < ecommerce_db/schema.sql
   ```
2. Insertar los datos de prueba:
   ```bash
   mysql -u usuario -p < ecommerce_db/seed.sql
   ```
3. Ejecutar las consultas de ejemplo:
   ```bash
   mysql -u usuario -p < ecommerce_db/queries.sql
   ```
4. Ejecutar la transacción de compra:
   ```bash
   mysql -u usuario -p < ecommerce_db/transaction.sql
   ```

## Evidencia de ejecución
### Productos con categoría
La consulta en `queries.sql` permite obtener productos como:
- Laptop Ultra — Electrónica
- Cafetera Express — Hogar
- Jeans Clásicos — Moda

### Stock bajo
La consulta de stock bajo muestra productos con cantidad menor a 5, por ejemplo:
- Smartphone X (3)
- Colcha King Size (2)
- Cartera de Cuero (1)

### Total de un pedido
El total calculado del pedido con `pedido_id = 1` es `824990.00`.

## Observaciones
- El campo `total` en la tabla `pedidos` se puede recalcular desde `pedido_detalle` usando `SUM(subtotal)`.
- La transacción en `transaction.sql` registra un pedido, inserta sus ítems y actualiza el stock, asegurando consistencia en MySQL.
