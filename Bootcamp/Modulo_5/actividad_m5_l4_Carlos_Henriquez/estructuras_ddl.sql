-- ACTIVIDAD N° 4
--  Carlos Felipe Henríquez Ancavil

-- 1. CREACIÓN DE TABLAS

CREATE TABLE departamentos (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL
);

CREATE TABLE empleados (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    correo VARCHAR(100),
    departamento_id INTEGER,
    FOREIGN KEY (departamento_id) REFERENCES departamentos (id)
);

-- EXPLICACIONES :
-- a) Qué es una clave primaria (PRIMARY KEY) y por qué se usa en 'id':
--    Es un identificador único e irrepetible para cada registro dentro de una tabla. 
--    Se usa en el 'id' para asegurar que nunca existan dos empleados o dos departamentos 
--    con la misma identificación, lo que permite enlazarlos de forma segura.

-- b) Qué significa NOT NULL:
--    Es una restricción que obliga a que ese campo jamás quede vacío. En este caso, 
--    me asegura que no puedo registrar un departamento o un empleado sin asignarle un nombre.

-- c) Qué relación existe entre empleados y departamentos:
--    Es una relación de "uno a muchos" (1:N). Un departamento puede tener muchos 
--    empleados asignados, pero un empleado pertenece a un solo departamento específico 
--    (gracias a la llave foránea 'departamento_id' que apunta hacia la tabla departamentos).



-- 2. MODIFICAR TABLAS EXISTENTES


-- Agrego un campo 'fecha_ingreso' tipo DATE a la tabla empleados
ALTER TABLE empleados 
ADD COLUMN fecha_ingreso DATE;

-- Agrego un campo 'ubicacion' tipo VARCHAR a la tabla departamentos
ALTER TABLE departamentos 
ADD COLUMN ubicacion VARCHAR(100);

-- Modifico el campo correo de empleados para que no permita nulos
ALTER TABLE empleados 
ALTER COLUMN correo SET NOT NULL;

-- Intento modificar una clave primaria:
-- Si intento eliminar o alterar el id de la tabla 'departamentos', la base de datos me bloquea.
-- ALTER TABLE departamentos DROP CONSTRAINT departamentos_pkey;
-- Resultado documentado: 
-- Lanza un error indicando que "no se puede eliminar la restricción" porque otras 
-- tablas dependen de ella. Específicamente, la llave foránea (FOREIGN KEY) que 
-- tenemos en la tabla 'empleados' me impide romper la clave primaria de 'departamentos'.



-- 3. ELIMINAR Y TRUNCAR TABLAS[cite: 10]


-- Sentencia para eliminar la tabla empleados.

DROP TABLE empleados;

-- Creacion de   una tabla temporal 
CREATE TABLE tabla_temporal (
    id SERIAL PRIMARY KEY,
    dato VARCHAR(50)
);

-- Inserto un par de registros para test
INSERT INTO tabla_temporal (dato) VALUES ('Prueba 1'), ('Prueba 2');

-- Ejecuto un TRUNCATE 
TRUNCATE TABLE tabla_temporal;

--  Diferencia entre DELETE y TRUNCATE:
-- * DELETE: Es una operación de manipulación de datos (DML). Borra los registros 
--   uno por uno. Permite usar la cláusula 'WHERE' para borrar solo algunas filas 
--   y se puede deshacer usando un ROLLBACK.
-- * TRUNCATE: Es una operación de definición de datos (DDL). Vacía la tabla por 
--   completo de un solo golpe, siendo mucho más rápida. No permite usar 'WHERE' 
--   (borra todo sí o sí) y además reinicia a cero los contadores automáticos (como el SERIAL).