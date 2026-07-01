## Actividad 6 - CRUD con Django

### Como funciona el flujo completo de una operacion CRUD

El CRUD se compone de cuatro operaciones basicas:

**Crear**: El usuario llena un formulario en /libros/crear/ y lo envia via POST. Django valida los datos con el ModelForm y guarda el registro en la BD. Si la validacion falla, el formulario se muestra con los errores.

**Leer (Listar)**: La vista listar_libros consulta todos los objetos Book y los pasa al template. El template recorre la lista con un for y muestra cada libro en una tabla con botones para editar o eliminar.

**Editar**: La vista recibe un id en la URL, busca el libro con get_object_or_404, y carga un formulario con los datos actuales. Al enviar, actualiza el registro existente en lugar de crear uno nuevo. Esto se logra pasando el parametro instance al ModelForm.

**Eliminar**: Similar a editar pero muestra una pagina de confirmacion antes de borrar. Solo cuando el usuario confirma via POST se ejecuta el delete. Esto evita borrados accidentales.

### Que aprendi sobre el enrutamiento y los parametros dinamicos

Las URLs con parametros dinamicos como `<int:id>` permiten capturar valores de la ruta y pasarlos a la vista. Django convierte automaticamente el valor al tipo indicado (int en este caso).

Las rutas se definen en urls.py de la app con path() y se incluyen en el urls.py principal con include(). Usar name='...' en cada ruta permite referenciarlas en los templates con {% url %} sin tener que escribir la ruta a mano. Si cambia la URL solo se modifica en un lugar.

### Pantallazos

- captura_listar.png - lista de libros
- captura_crear.png - formulario de creacion
- captura_editar.png - formulario de edicion
- captura_eliminar.png - confirmacion de eliminacion
