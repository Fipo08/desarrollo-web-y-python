## Actividad N°4 - Creacion y Manejo de Formularios con Django

**Nombre:** Carlos Felipe Henriquez Ancavil

---

### ¿Que aprendiste sobre el flujo entre formulario, vista y template?

El flujo funciona asi:

1. **El formulario** (forms.py) define los campos del formulario y sus reglas de validacion. En este caso, `ContactoForm` tiene nombre, correo y mensaje, con una validacion personalizada en `clean_mensaje()` que exige minimo 10 caracteres.

2. **La vista** (views.py) recibe la peticion HTTP. Si es GET, crea un formulario vacio y lo envia al template. Si es POST, crea el formulario con los datos recibidos, llama a `is_valid()` para validar, y si todo esta bien procesa los datos.

3. **El template** (contacto.html) recibe el formulario y lo renderiza en HTML. Usa herencia de base.html y muestra los errores de validacion bajo cada campo.

Lo principal que aprendi es como Django conecta estas tres partes: el formulario define las reglas, la vista controla la logica y el template muestra todo al usuario.

### ¿Cual es la ventaja de usar ModelForm?

La ventaja principal es que evita repetir codigo entre el modelo y el formulario. Con ModelForm declaras el modelo y los campos a incluir, y Django genera automaticamente los campos del formulario segun el modelo.

Otras ventajas:
- Menos codigo que escribir y mantener
- Si cambia el modelo, el formulario se actualiza solo
- El metodo `save()` guarda directamente en la base de datos
- Las validaciones del modelo se aplican automaticamente
