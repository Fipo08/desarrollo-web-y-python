Actividad N6 - Levantamiento y Gestion del Sistema Administrativo de Django
Nombre: Carlos Felipe Henriquez Ancavil
Modulo: Control de Seguridad de Acceso con Django

Implementacion:

Para esta actividad use el proyecto de la actividad anterior y me centre en
personalizar el panel de administracion de Django. Registre los modelos User,
Group y Permission en el admin con configuraciones propias.

En usuarios cree un CustomUserAdmin que muestra username, email, nombre,
apellido, si es staff y si esta activo. Tambien agregue filtros para staff,
superuser, activo y grupos, y organice los fieldsets en secciones de
credenciales, informacion personal, permisos y fechas.

Para grupos hice un CustomGroupAdmin que muestra el nombre del grupo y la
cantidad de permisos que tiene, con busqueda por nombre y filter_horizontal
para asignar permisos de forma mas visual.

Los permisos los registre con PermissionAdmin mostrando nombre, content_type
y codename, con filtros por aplicacion y busqueda.

Ademas cree un modelo Profile con telefono, departamento y fecha de
contratacion vinculado a User, y lo puse como inline en la pagina de
usuario del admin para poder editar el perfil ahi mismo.

Superusuario:
   Usuario: admin
   Contrasena: admin123

Como ejecutar:
   cd actividad_m6_l6
   python manage.py runserver

Rutas:
   /admin/                 - Panel de administracion
   /admin/auth/user/       - Gestion de usuarios
   /admin/auth/group/      - Gestion de grupos
   /admin/auth/permission/ - Gestion de permisos
   /admin/cuentas/profile/ - Gestion de perfiles
   /                       - Home
   /login/                 - Login
   /dashboard/             - Dashboard usuario
   /admin-dashboard/       - Dashboard admin
