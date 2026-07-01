# Actividad M5 L5: Modelo Entidad-Relación y Transformación al Modelo Relacional

## Descripción de la Actividad

Esta actividad académica se centra en el diseño de un modelo Entidad-Relación (E-R) para un sistema de matrículas universitarias y su posterior transformación al modelo relacional en SQL. El escenario involucra el registro de estudiantes, cursos y matrículas realizadas.

## Contenido de la Actividad

1. **[Diseño del Modelo Entidad-Relación](modelo_er.md)**: Identificación de entidades, atributos, relaciones y cardinalidades.

2. **[Transformación al Modelo Relacional](modelo_relacional.sql)**: Creación de tablas SQL con claves primarias, foráneas y restricciones apropiadas.

3. **[Diccionario de Datos](diccionario_datos.md)**: Documentación detallada de cada tabla y sus campos.

4. **[Reflexión Final](reflexion.md)**: Análisis de dificultades, ventajas de la normalización y criterios para desnormalización.

## Escenario del Problema

Una universidad desea registrar a sus estudiantes, los cursos que ofrece y las matrículas realizadas. Las reglas de negocio especifican que cada estudiante tiene RUT, nombre y correo; cada curso tiene código, nombre y docente responsable; y un estudiante puede estar inscrito en muchos cursos, con la matrícula registrando fecha y año de inscripción.

## Autor
Carlos Henriquez