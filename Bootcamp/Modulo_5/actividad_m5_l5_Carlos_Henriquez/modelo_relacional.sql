-- Transformación al Modelo Relacional
-- Base de datos para sistema de matrículas universitarias

-- Creación de la tabla estudiantes
CREATE TABLE estudiantes (
    rut VARCHAR(12) PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    correo VARCHAR(100) NOT NULL UNIQUE
);

-- Creación de la tabla cursos
CREATE TABLE cursos (
    codigo VARCHAR(10) PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    docente VARCHAR(100) NOT NULL
);

-- Creación de la tabla matriculas
CREATE TABLE matriculas (
    rut VARCHAR(12) NOT NULL,
    codigo VARCHAR(10) NOT NULL,
    fecha_inscripcion DATE NOT NULL,
    año_inscripcion INT NOT NULL,
    PRIMARY KEY (rut, codigo, año_inscripcion),
    FOREIGN KEY (rut) REFERENCES estudiantes(rut),
    FOREIGN KEY (codigo) REFERENCES cursos(codigo)
);

-- Comentarios adicionales:
-- - Se asume que el RUT chileno tiene máximo 12 caracteres (incluyendo puntos y guión)
-- - Los códigos de curso se limitan a 10 caracteres alfanuméricos
-- - La clave primaria compuesta de matriculas permite múltiples matrículas por estudiante-curso en diferentes años
-- - El correo electrónico debe ser único por estudiante
-- - Todas las claves foráneas tienen restricciones de integridad referencial