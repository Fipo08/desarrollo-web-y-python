
## 1. ¿Cuál fue la mayor dificultad al transformar el modelo conceptual al relacional?

La mayor dificultad en la transformación del modelo conceptual al relacional fue determinar la clave primaria apropiada para la tabla de matrículas. Dado que se trata de una relación muchos a muchos con atributos adicionales, era necesario decidir qué combinación de campos formaría una clave primaria única que permitiera identificar de manera unívoca cada registro de matrícula. La decisión de incluir el año de inscripción en la clave primaria surgió del análisis de las reglas de negocio, considerando que un estudiante podría matricularse en el mismo curso en años diferentes. Esta decisión requiere un entendimiento profundo del dominio del problema para evitar redundancias o restricciones excesivas.

## 2. ¿Qué ventajas tiene normalizar una base de datos?

La normalización de una base de datos ofrece varias ventajas significativas:

- **Eliminación de redundancias**: Reduce la duplicación de datos, lo que ahorra espacio de almacenamiento y facilita el mantenimiento.
- **Integridad de datos**: Minimiza las anomalías de actualización, inserción y eliminación, asegurando que los cambios se propaguen correctamente.
- **Mejor organización**: Facilita la comprensión y modificación del esquema de la base de datos.
- **Flexibilidad**: Permite cambios en la estructura sin afectar otras partes del sistema.
- **Eficiencia en consultas**: Aunque puede requerir joins más complejos, mejora la consistencia y reduce errores.

## 3. ¿Cuándo conviene desnormalizar una base de datos?

La desnormalización conviene en situaciones específicas donde el rendimiento es crítico y la integridad de datos puede sacrificarse parcialmente:

- **Optimización de consultas de lectura intensiva**: Cuando hay operaciones de consulta muy frecuentes que requieren joins complejos, la desnormalización puede reducir el tiempo de respuesta.
- **Sistemas de reporting y análisis**: En data warehouses o sistemas OLAP donde la velocidad de consulta es más importante que la actualización frecuente de datos.
- **Aplicaciones con patrones de acceso predecibles**: Cuando se conoce de antemano qué consultas serán más comunes y se pueden optimizar para ellas.
- **Limitaciones de hardware**: En entornos con recursos limitados donde los joins complejos afectan significativamente el rendimiento.
- **Datos históricos inmutables**: Cuando los datos no cambian frecuentemente, se puede desnormalizar para simplificar consultas.

Sin embargo, la desnormalización debe hacerse con precaución, ya que aumenta el riesgo de inconsistencias y complica las actualizaciones. Generalmente se recomienda mantener la normalización y optimizar mediante índices, caching o estrategias de consulta en lugar de desnormalizar.