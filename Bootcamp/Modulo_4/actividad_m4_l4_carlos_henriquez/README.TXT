
1. INTERACCIÓN ENTRE OBJETOS:
En el archivo 'main.py', instancié diferentes objetos (un Profesor, 
un Alumno, una Asignatura y un Curso). La interacción se da cuando, por 
ejemplo, el Curso recibe al Alumno mediante el método agregar_alumno(), 
o cuando el Profesor interactúa con la Evaluación al momento de asignar 
una nota.

2. POLIMORFISMO:
Aproveché la herencia de la clase 'Persona' para aplicar polimorfismo. 
Tanto la clase padre como 'Alumno' y 'Profesor' tienen el método 
get_datos_contacto(). Sin embargo, sobreescribí este método en las 
clases hijas para que, al llamarlo, devuelva un formato distinto 
dependiendo de si el objeto es un alumno (muestra su matrícula) o un 
profesor (muestra su departamento).

3. SOBRECARGA DE MÉTODOS:
Dado que Python no soporta la sobrecarga de métodos nativa (es decir, 
escribir el mismo método varias veces con distintos argumentos como se 
haría en Java o C++), implementé este concepto simulándolo a través de 
argumentos por defecto.
En la clase Profesor, el método calificar_alumno() recibe la nota base, 
pero tiene un tercer parámetro opcional llamado 'nota_extra=0'. 
De esta forma, el método se puede llamar pasándole 2 argumentos o 3 
argumentos, logrando exactamente el mismo comportamiento de una sobrecarga.

4. ENCAPSULAMIENTO Y VISIBILIDAD:
Respeté el diagrama utilizando la sintaxis de Python para la visibilidad:
- Un guion bajo (_) para atributos protegidos (ej: _rut en Persona).
- Dos guiones bajos (__) para atributos privados (ej: __numero_matricula).

