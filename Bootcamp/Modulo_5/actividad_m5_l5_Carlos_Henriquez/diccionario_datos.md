# Diccionario de Datos

## Tabla: estudiantes

| Campo   | Tipo de Dato    | Permite Nulos | Clave Primaria | Clave Foránea | Observaciones |
|---------|-----------------|---------------|----------------|---------------|---------------|
| rut     | VARCHAR(12)    | NO           | SÍ            | NO           | Identificador único chileno con formato XX.XXX.XXX-X |
| nombre  | VARCHAR(100)   | NO           | NO            | NO           | Nombre completo del estudiante |
| correo  | VARCHAR(100)   | NO           | NO            | NO           | Dirección de correo electrónico, debe ser única |

## Tabla: cursos

| Campo    | Tipo de Dato     | Permite Nulos | Clave Primaria | Clave Foránea | Observaciones |
|----------|------------------|---------------|----------------|---------------|---------------|
| codigo   | VARCHAR(10)     | NO           | SÍ            | NO           | Identificador único alfanumérico del curso |
| nombre   | VARCHAR(100)    | NO           | NO            | NO           | Nombre descriptivo del curso |
| docente  | VARCHAR(100)    | NO           | NO            | NO           | Nombre del docente responsable del curso |

## Tabla: matriculas

| Campo              | Tipo de Dato    | Permite Nulos | Clave Primaria | Clave Foránea | Observaciones |
|--------------------|-----------------|---------------|----------------|---------------|---------------|
| rut                | VARCHAR(12)    | NO           | SÍ (compuesta) | SÍ           | Referencia a estudiantes.rut |
| codigo             | VARCHAR(10)    | NO           | SÍ (compuesta) | SÍ           | Referencia a cursos.codigo |
| fecha_inscripcion  | DATE           | NO           | NO            | NO           | Fecha en que se realizó la matrícula |
| año_inscripcion    | INT            | NO           | SÍ (compuesta) | NO           | Año académico de la matrícula |

## Notas Generales
- Las claves primarias compuestas en la tabla `matriculas` permiten múltiples matrículas del mismo estudiante en el mismo curso en diferentes años.
- Todas las claves foráneas tienen restricciones de integridad referencial activadas.
- Los tipos de datos VARCHAR se han dimensionado considerando longitudes realistas para el contexto chileno.
- No se permiten valores nulos en campos críticos para mantener la integridad de los datos.