# Diseño del Modelo Entidad-Relación

## Entidades Identificadas

### 1. Estudiante
Representa a los estudiantes matriculados en la universidad.

**Atributos:**
- RUT (clave primaria): Identificador único del estudiante (formato chileno: XX.XXX.XXX-X)
- Nombre: Nombre completo del estudiante
- Correo: Dirección de correo electrónico del estudiante

### 2. Curso
Representa los cursos ofrecidos por la universidad.

**Atributos:**
- Código (clave primaria): Identificador único del curso
- Nombre: Nombre del curso
- Docente: Nombre del docente responsable del curso

### 3. Matrícula
Representa la relación entre estudiantes y cursos, incluyendo información adicional sobre la inscripción.

**Atributos:**
- Fecha_Inscripción: Fecha en que se realizó la matrícula
- Año_Inscripción: Año académico de la matrícula

## Relaciones

### Relación: Estudiante - Matrícula - Curso
- **Tipo de relación:** Muchos a Muchos (N:M)
- **Cardinalidad:** Un estudiante puede matricularse en muchos cursos, y un curso puede tener muchos estudiantes matriculados.
- **Entidad intermedia:** Matrícula (necesaria para almacenar atributos específicos de la relación)

## Diagrama E-R (Descripción Textual)

```
Estudiante (1) ---- (N) Matrícula (N) ---- (1) Curso
     |                       |                       |
   RUT (PK)            Fecha_Inscripción         Código (PK)
   Nombre               Año_Inscripción          Nombre
   Correo                                     Docente
```

## Claves Primarias
- **Estudiante:** RUT
- **Curso:** Código
- **Matrícula:** Combinación de RUT (FK), Código (FK), Fecha_Inscripción y Año_Inscripción

## Entidades Débiles
No existen entidades débiles en este modelo. Todas las entidades tienen identificadores únicos independientes.

## Explicación del Diseño

El diseño se basa en las reglas de negocio proporcionadas:
- La relación N:M entre estudiantes y cursos requiere una entidad intermedia (Matrícula) para almacenar los atributos específicos de la inscripción.
- Se asume que un estudiante puede matricularse en el mismo curso en diferentes años, por lo que la clave primaria de Matrícula incluye el año.
- Los atributos de identificación (RUT y Código) son únicos y no nulos.
- No se incluyen restricciones adicionales como límites de matrículas por estudiante, ya que no fueron especificadas en las reglas de negocio.