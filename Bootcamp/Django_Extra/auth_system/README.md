# Desarrollo Portafolio Modulo 6

**Nombre:** Carlos Felipe Henriquez Ancavil
**Modulo:** Control de Seguridad de Acceso con Django

Sistema de autenticacion en Django para un ecommerce. Tiene login, registro, logout y vistas protegidas que solo se pueden ver si inicias sesion.

## Como ejecutar

primero te posicionas en la carpeta:

```bash
cd "Desarrollo Portafolio Modulo 6"
```

migras la base de datos:

```bash
python manage.py migrate
```

y ejecutas el servidor:

```bash
python manage.py runserver
```

despues abres http://127.0.0.1:8000/ en el navegador.

## Superusuario

si quieres entrar al admin de django:

```bash
python manage.py createsuperuser
```

yo cree uno de prueba:
- usuario: admin
- contrasena: admin123

## Rutas de la pagina

| Ruta | Descripcion |
|------|-------------|
| `/` | Pagina de inicio, la primera que ves |
| `/login/` | Para iniciar sesion |
| `/logout/` | Para cerrar sesion |
| `/register/` | Para crear una cuenta nueva |
| `/dashboard/` | Panel del usuario, **solo si tienes sesion** |
| `/productos/` | Catalogo de productos, **tambien protegida** |
| `/admin/` | Panel de administracion de Django (solo staff) |

## Lo que hice

- Login y logout usando las vistas que ya trae Django (LoginView y LogoutView)
- Registro de usuarios con UserCreationForm (te pide username, password y confirmar password)
- El dashboard y la pagina de productos solo se pueden ver si iniciaste sesion, si no te manda al login (eso lo hace LoginRequiredMixin)
- Use un template base.html y los demas templates heredan de ahi, asi el menu cambia si estas logueado o no
- En la pagina de productos puse una tabla con algunos productos de ejemplo (Laptop, Teclado, Mouse, etc.)

## Capturas de evidencia

(Incluir capturas de pantalla del registro, inicio de sesion y dashboard)
