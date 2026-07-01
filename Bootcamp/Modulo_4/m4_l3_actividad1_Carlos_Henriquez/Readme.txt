1. CLASES Y HERENCIA:
Decidí crear una clase base o superclase llamada "Persona", ya que me 
di cuenta de que tanto los alumnos como los profesores comparten datos 
comunes (rut, nombre, correo). Usando herencia, las clases "Alumno" y 
"Profesor" toman esos datos automáticamente, y así solo tuve que definir 
sus atributos específicos (como la matrícula del alumno o el departamento 
del profesor) para evitar repetir código. También definí las clases 
"Asignatura", "Curso" y "Evaluacion" para manejar toda la parte académica.

2. ATRIBUTOS, MÉTODOS Y VISIBILIDAD (ENCAPSULAMIENTO):
Apliqué los niveles de visibilidad para proteger la información del sistema:
- Privado (-): Dejé la gran mayoría de los atributos de forma privada para 
  que no se puedan alterar directamente desde afuera de la clase.
- Protegido (#): Lo usé específicamente en los atributos de la clase padre 
  "Persona", para asegurarme de que las clases hijas (Alumno/Profesor) 
  puedan acceder a ellos de forma directa.
- Público (+): Lo dejé para los métodos (las acciones, como calificar a 
  un alumno o inscribir un curso), ya que es la forma en la que los objetos 
  van a interactuar entre sí.

3. RELACIONES ENTRE CLASES:
Me enfoqué en conectar las entidades de la forma más lógica según el 
mundo real:
- Asociación: Un profesor dicta varios cursos.
- Agregación: Un curso tiene a varios alumnos inscritos y pertenece a una 
  asignatura. Elegí agregación aquí porque tanto los alumnos como las 
  asignaturas existen de forma independiente (si el curso se cancela, el 
  alumno sigue existiendo en el sistema).
- Composición: Un curso tiene evaluaciones. Aquí decidí usar composición 
  porque es una relación mucho más fuerte; si un curso específico se 
  elimina, sus evaluaciones y notas ya no tienen sentido por sí solas.

Siento que con este diagrama la estructura quedó súper clara y ya me da 
una base sólida para empezar a levantar las clases en el código.