Actividad N°5 - Generar un Sistema de Autenticacion
Nombre: Carlos Felipe Henriquez Ancavil
Modulo: Control de Seguridad de Acceso con Django

Implementacion:

1. Login/Logout: Se utilizaron las vistas integradas LoginView y LogoutView
   de Django, que manejan el modelo Auth automaticamente.

2. Proteccion de vistas: Se uso @login_required para restringir el acceso a
   las paginas de dashboard y admin_dashboard. Si un usuario no esta
   autenticado, es redirigido al login.

3. Control de permisos: Se uso @permission_required('auth.view_user') en la
   vista admin_dashboard. Solo usuarios con ese permiso pueden acceder.

4. Redireccionamiento: Configurado con LOGIN_URL = '/login/' y
   LOGIN_REDIRECT_URL = '/dashboard/' en settings.py.

5. Templates: Se creo una plantilla base (base.html) con navbar que muestra
   opciones segun el estado de autenticacion y los permisos del usuario.

Superusuario creado:
   Usuario: admin
   Contrasena: admin123

Como ejecutar:
   cd actividad_m6_l5
   .venv\Scripts\activate
   python manage.py migrate
   python manage.py runserver

Rutas:
   /                    - Pagina publica (home)
   /login/              - Inicio de sesion
   /logout/             - Cerrar sesion
   /dashboard/          - Protegida (requiere login)
   /admin-dashboard/    - Protegida (requiere permiso auth.view_user)
   /admin/              - Panel de administracion Django
