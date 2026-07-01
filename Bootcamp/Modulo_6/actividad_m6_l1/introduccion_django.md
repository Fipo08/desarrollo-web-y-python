Carlos Felipe Henríquez Ancavil
Bootcamp Python Full Stack
Módulo 6 - Clase 1



## 1. ¿Qué es Django?

**¿Qué tipo de framework es Django?**
Django es un framework web de alto nivel escrito en Python que sigue el patrón de diseño MTV (Model-Template-View). Es un framework "full-stack" porque incluye todo lo necesario para construir aplicaciones web completas: ORM, autenticación, panel de administración, enrutamiento, plantillas, etc.

**¿Qué tipo de aplicaciones permite construir?**
Permite construir cualquier tipo de aplicación web: desde sitios informativos y blogs, hasta redes sociales, plataformas de comercio electrónico, sistemas de gestión de contenidos (CMS), APIs RESTful, dashboards interactivos y aplicaciones empresariales complejas.

**Tres ventajas de usar Django sobre Python puro para desarrollo web:**
1. **Baterías incluidas**: Django viene con un montón de funcionalidades listas para usar (ORM, autenticación, admin, formularios, etc.), lo que acelera enormemente el desarrollo en comparación con construir todo desde cero con Python puro.
2. **Seguridad integrada**: Django protege contra vulnerabilidades web comunes como SQL injection, XSS, CSRF y clickjacking de forma predeterminada, sin necesidad de configuraciones adicionales.
3. **Escalabilidad y comunidad**: Django tiene una comunidad enorme, documentación excelente y una arquitectura modular que permite escalar desde un proyecto pequeño hasta aplicaciones de alto tráfico como Instagram o Pinterest.

---

## 2. Entornos virtuales en Python

**¿Qué es un entorno virtual en Python y para qué sirve?**
Un entorno virtual es un directorio aislado que contiene su propia instalación de Python y sus propias dependencias. Sirve para mantener separadas las dependencias de cada proyecto, evitando conflictos entre versiones de librerías.

**¿Qué ventajas tiene crear un entorno virtual para un proyecto Django?**
- Aísla las dependencias del proyecto Django (como la versión de Django misma) del resto del sistema.
- Permite tener múltiples proyectos Django con diferentes versiones de Django o librerías en la misma máquina.
- Facilita la reproducción del entorno en otros equipos (mediante `requirements.txt`).
- Evita conflictos con proyectos del sistema operativo u otros proyectos Python.

**Explicación del comando `python -m venv venv`:**
Este comando crea un entorno virtual en Python. `python -m venv` ejecuta el módulo `venv` de Python, que es el encargado de crear entornos virtuales. El segundo `venv` es el nombre del directorio donde se creará el entorno (en este caso, una carpeta llamada `venv`). Al ejecutarlo, Python copia su propio intérprete y la biblioteca estándar dentro de esa carpeta, creando un entorno aislado para instalar dependencias sin afectar al sistema.

---

## 3. Estructura y diseño de Django

**¿Qué es el patrón MVC y cómo se aplica en Django (MTV)?**
El patrón MVC (Model-View-Controller) es un patrón de diseño que separa una aplicación en tres componentes: el Modelo (datos y lógica de negocio), la Vista (presentación de datos al usuario) y el Controlador (maneja las entradas del usuario y coordina el flujo). Django implementa una variación llamada MTV (Model-Template-View), donde el Template reemplaza a la View del MVC (presentación) y la View de Django reemplaza al Controller (lógica que conecta el modelo con la plantilla).

**Tabla comparativa MVC vs MTV:**

| Concepto tradicional (MVC) | Nombre en Django (MTV) | Función |
|---|---|---|
| Model | **Model** | Define la estructura de los datos, la lógica de negocio y la interacción con la base de datos a través del ORM. |
| View | **Template** | Es la capa de presentación. Archivos HTML que definen cómo se renderiza la información al usuario. |
| Controller | **View** | Contiene la lógica que recibe las peticiones del usuario, consulta los modelos y pasa los datos a los templates para renderizar la respuesta. |

**¿Qué es el enrutador de Django y qué papel cumple en una aplicación web?**
El enrutador de Django (definido en el archivo `urls.py`) es el sistema que mapea las URLs solicitadas por el usuario con las vistas correspondientes. Cuando un usuario hace una petición a una URL, Django recorre las rutas definidas hasta encontrar una que coincida y ejecuta la vista asociada. Su papel es fundamental porque define la estructura de navegación de la aplicación y organiza cómo se accede a cada recurso.

---

## 4. Principios del desarrollo con Django

**¿Qué significa el principio DRY ("Don't Repeat Yourself") y cómo lo aplica Django?**
DRY significa "No te repitas". Es un principio que busca evitar la duplicación de código. Django lo aplica de varias formas: el ORM permite definir los modelos una sola vez y generar automáticamente las tablas, consultas y relaciones; el sistema de templates permite reutilizar componentes (herencia de templates, includes); y el panel de administración se genera automáticamente a partir de los modelos sin necesidad de escribir CRUDs manualmente.

**¿Qué significa que Django tenga una "estructura flexible y minimalista"?**
Significa que Django proporciona una estructura base de proyecto con lo esencial para funcionar, pero no impone restricciones rígidas. Puedes organizar tu código en aplicaciones dentro del proyecto, agregar o quitar módulos según necesites, y personalizar casi cualquier aspecto sin tener que pelear contra el framework. Todo lo que no uses simplemente se ignora.

**¿Qué son los Templates en Django y qué rol cumplen en la renderización de contenido?**
Los Templates son archivos (generalmente HTML) que contienen la estructura visual de la aplicación junto con etiquetas especiales de Django (template tags y filtros) que permiten mostrar datos dinámicos. Su rol es separar la lógica de presentación de la lógica de negocio: las vistas procesan los datos y se los pasan a los templates, que se encargan de formatearlos y mostrarlos al usuario final.
