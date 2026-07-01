
1.¿Qué es un modelo de datos y para qué sirve en bases relacionales?
Un modelo de datos es una representación abstracta de la estructura lógica de una base de datos. Define cómo se organizan, almacenan y relacionan los datos. En bases relacionales, sirve para definir tablas, columnas, tipos de datos, restricciones y relaciones (claves primarias/foráneas). Permite garantizar integridad, evitar redundancias y facilitar la consulta de información.

2.¿Qué es una clave foránea y qué garantiza?
Una clave foránea (foreign key) es una columna o conjunto de columnas en una tabla que hace referencia a la clave primaria de otra tabla. Garantiza la integridad referencial, es decir, que no existan valores huérfanos: todo valor de la clave foránea debe existir como clave primaria en la tabla referenciada. También puede definir acciones como ON DELETE CASCADE.