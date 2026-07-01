# Transacciones en Bases de Datos
**Autor:** Carlos Felipe Henríquez Ancavil

## 1. ¿Qué es una transacción y por qué es importante?
Para mí, una transacción es básicamente un bloque de operaciones SQL (como un grupo de sentencias INSERT, UPDATE o DELETE) que se agrupan y se ejecutan como si fueran una sola unidad lógica de trabajo. Es súper importante porque nos asegura que la base de datos no quede a medias si ocurre algún error, como una caída del sistema. O se aplican todos los cambios del bloque, o no se aplica ninguno, lo que mantiene la información siempre consistente.

## 2. Propiedades ACID
* **Atomicidad:** Es la regla del "todo o nada". Todas las operaciones dentro de la transacción se completan con éxito, o si una sola falla, se cancela todo el bloque completo.
* **Consistencia:** Asegura que la transacción solo lleve la base de datos de un estado válido a otro estado válido, respetando siempre las reglas que definimos (como las llaves foráneas).
* **Aislamiento:** Permite que, si hay varias transacciones corriendo al mismo tiempo, no interfieran entre sí[cite: 8]. Los cambios que estoy haciendo en una transacción son "invisibles" para el resto hasta que los confirme.
* **Durabilidad:** Garantiza que una vez que confirmamos la transacción, los cambios quedan guardados de forma permanente en el disco[cite: 8], incluso si el servidor se apaga justo un segundo después.

## 3. Ejercicio Práctico en SQL y Documentación
Primero probé ejecutando este bloque:

BEGIN;
UPDATE pedidos SET total = 50000 WHERE id = 101;
ROLLBACK;

Lo que ocurrió: Al ir a verificar los datos en mi tabla pedidos, vi que el cambio no fue aplicado[cite: 8]. El valor del total para el pedido con id = 1 se mantuvo exactamente igual que antes de iniciar el bloque.

Luego probé con este segundo bloque:

BEGIN;
DELETE FROM pedidos WHERE id = 102;
COMMIT;
Lo que ocurrió: Al revisar la tabla nuevamente, comprobé que el cambio sí fue aplicado[cite: 8]. El pedido con id = 2 desapareció de la base de datos de forma permanente.

##  4. Diferencia entre ROLLBACK y COMMIT

La gran diferencia que noté al hacer el ejercicio es que COMMIT sirve para confirmar la transacción y guardar todos los cambios en la base de datos para siempre[cite: 8]. En cambio, ROLLBACK funciona como un botón de emergencia para "deshacer"[cite: 8]; cancela cualquier modificación que haya intentado hacer desde que escribí BEGIN y devuelve la base de datos al estado exacto en el que estaba antes.

