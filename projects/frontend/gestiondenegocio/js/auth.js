class SistemaAutenticacion {
    constructor() {
        this.SESSION_KEY = 'almacen_sesion_activa';
        this.USUARIOS_KEY = 'almacen_usuarios_db';
        this.TIMEOUT_SESION = 30 * 60 * 1000;
        this.pendienteSetup = false;
        this.modoLauncher = window.location.protocol === 'http:' || window.location.protocol === 'https:';

        this.cargarDesdeDiscoSync();
        this.inicializarAutenticacion();
        this.verificarSesion();
    }

    esModoLauncher() {
        return this.modoLauncher;
    }

    cargarDesdeDiscoSync() {
        if (!this.modoLauncher) return;
        if (localStorage.getItem(this.USUARIOS_KEY)) return;

        try {
            var xhr = new XMLHttpRequest();
            xhr.open('GET', '/api/usuarios', false);
            xhr.send();
            if (xhr.status === 200 && xhr.responseText && xhr.responseText !== 'null') {
                var data = JSON.parse(xhr.responseText);
                if (data && data.usuarios && data.usuarios.length > 0) {
                    localStorage.setItem(this.USUARIOS_KEY, xhr.responseText);
                    return;
                }
            }
        } catch (e) {}
        if (!localStorage.getItem(this.USUARIOS_KEY)) {
            this.pendienteSetup = true;
        }
    }

    inicializarAutenticacion() {
        if (!this.modoLauncher && !localStorage.getItem(this.USUARIOS_KEY)) {
            this.pendienteSetup = true;
        }

        window.addEventListener('beforeunload', () => {
            this.registrarSalida();
        });

        this.iniciarVerificadorTimeout();
    }

    sincronizarADisco() {
        if (!this.modoLauncher) return;
        try {
            var data = localStorage.getItem(this.USUARIOS_KEY);
            if (data) {
                var xhr = new XMLHttpRequest();
                xhr.open('POST', '/api/usuarios', false);
                xhr.setRequestHeader('Content-Type', 'application/json');
                xhr.send(data);
            }
        } catch (e) {}
    }

    async hashPassword(password) {
        const encoder = new TextEncoder();
        const data = encoder.encode(password.trim() + 'SELECTA_SALT_2024');
        const hashBuffer = await crypto.subtle.digest('SHA-256', data);
        const hashArray = Array.from(new Uint8Array(hashBuffer));
        return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
    }

    async verificarPassword(passwordIngresada, passwordHash) {
        const hash = await this.hashPassword(passwordIngresada);
        return hash === passwordHash;
    }

    async setupAdmin(nombre, usuario, password) {
        if (!this.pendienteSetup) {
            return { exito: false, mensaje: 'El administrador ya está configurado' };
        }

        if (!password || password.trim().length < 6) {
            return { exito: false, mensaje: 'La contraseña debe tener al menos 6 caracteres' };
        }

        if (password !== password.trim() || /\s/.test(password)) {
            return { exito: false, mensaje: 'La contraseña no puede tener espacios al inicio, al final, ni en medio' };
        }

        const passwordHash = await this.hashPassword(password);
        const usuariosIniciales = {
            usuarios: [{
                id: 'admin_1',
                nombre: nombre,
                usuario: usuario,
                password: passwordHash,
                rol: 'admin',
                fechaCreacion: new Date().toISOString(),
                ultimoAcceso: null,
                activo: true
            }]
        };
        localStorage.setItem(this.USUARIOS_KEY, JSON.stringify(usuariosIniciales));
        this.pendienteSetup = false;
        this.sincronizarADisco();
        return { exito: true, mensaje: `Administrador "${nombre}" creado exitosamente` };
    }

    async login(usuario, password) {
        if (!usuario || !password) {
            return { exito: false, mensaje: 'Usuario y contraseña son requeridos' };
        }

        const datos = JSON.parse(localStorage.getItem(this.USUARIOS_KEY));
        if (!datos) {
            return { exito: false, mensaje: 'No hay usuarios registrados. Debes configurar el administrador.' };
        }

        const usuarioEncontrado = datos.usuarios.find(u =>
            u.usuario === usuario && u.activo === true
        );

        if (!usuarioEncontrado) {
            return { exito: false, mensaje: 'Usuario o contraseña incorrectos' };
        }

        const passwordValida = await this.verificarPassword(password, usuarioEncontrado.password);
        if (!passwordValida) {
            return { exito: false, mensaje: 'Usuario o contraseña incorrectos' };
        }

        const sesion = {
            usuarioId: usuarioEncontrado.id,
            usuario: usuarioEncontrado.usuario,
            nombre: usuarioEncontrado.nombre,
            rol: usuarioEncontrado.rol,
            fechaLogin: new Date().toISOString(),
            ultimaActividad: new Date().getTime(),
            token: this.generarToken()
        };

        localStorage.setItem(this.SESSION_KEY, JSON.stringify(sesion));

        usuarioEncontrado.ultimoAcceso = new Date().toISOString();
        localStorage.setItem(this.USUARIOS_KEY, JSON.stringify(datos));
        this.sincronizarADisco();

        return { exito: true, mensaje: `Bienvenido, ${usuarioEncontrado.nombre}`, usuario: usuarioEncontrado };
    }

    logout() {
        this.registrarSalida();
        localStorage.removeItem(this.SESSION_KEY);
        return true;
    }

    registrarSalida() {
        const sesion = this.obtenerSesion();
        if (sesion) {
            const datos = JSON.parse(localStorage.getItem(this.USUARIOS_KEY));
            if (datos) {
                const usuario = datos.usuarios.find(u => u.id === sesion.usuarioId);
                if (usuario) {
                    usuario.ultimoAcceso = new Date().toISOString();
                    localStorage.setItem(this.USUARIOS_KEY, JSON.stringify(datos));
                }
            }
        }
        this.sincronizarADisco();
    }

    obtenerSesion() {
        const sesion = localStorage.getItem(this.SESSION_KEY);
        return sesion ? JSON.parse(sesion) : null;
    }

    estaSesionActiva() {
        const sesion = this.obtenerSesion();
        if (!sesion) return false;

        const ahora = new Date().getTime();
        const tiempoTranscurrido = ahora - sesion.ultimaActividad;

        if (tiempoTranscurrido > this.TIMEOUT_SESION) {
            this.logout();
            return false;
        }

        return true;
    }

    verificarSesion() {
        if (!this.estaSesionActiva()) {
            localStorage.removeItem(this.SESSION_KEY);
            return false;
        }

        const sesion = this.obtenerSesion();
        if (sesion) {
            sesion.ultimaActividad = new Date().getTime();
            localStorage.setItem(this.SESSION_KEY, JSON.stringify(sesion));
        }

        return true;
    }

    actualizarActividad() {
        const sesion = this.obtenerSesion();
        if (sesion) {
            sesion.ultimaActividad = new Date().getTime();
            localStorage.setItem(this.SESSION_KEY, JSON.stringify(sesion));
        }
    }

    generarToken() {
        return Math.random().toString(36).substr(2) +
               Math.random().toString(36).substr(2) +
               new Date().getTime().toString(36);
    }

    async agregarUsuario(nombre, usuario, password, rol = 'usuario') {
        const datos = JSON.parse(localStorage.getItem(this.USUARIOS_KEY));
        if (!datos) return { exito: false, mensaje: 'Base de datos de usuarios no encontrada' };

        if (datos.usuarios.find(u => u.usuario === usuario)) {
            return { exito: false, mensaje: 'El usuario ya existe' };
        }

        if (!password || password.trim().length < 6) {
            return { exito: false, mensaje: 'La contraseña debe tener al menos 6 caracteres' };
        }

        if (password !== password.trim() || /\s/.test(password)) {
            return { exito: false, mensaje: 'La contraseña no puede tener espacios' };
        }

        const passwordHash = await this.hashPassword(password);
        const nuevoUsuario = {
            id: 'usr_' + Date.now() + '_' + Math.random().toString(36).substr(2, 4),
            nombre: nombre,
            usuario: usuario,
            password: passwordHash,
            rol: rol,
            fechaCreacion: new Date().toISOString(),
            ultimoAcceso: null,
            activo: true
        };

        datos.usuarios.push(nuevoUsuario);
        localStorage.setItem(this.USUARIOS_KEY, JSON.stringify(datos));
        this.sincronizarADisco();

        return { exito: true, mensaje: `Usuario "${usuario}" creado exitosamente`, usuario: nuevoUsuario };
    }

    async cambiarPassword(usuarioId, passwordActual, passwordNueva) {
        const datos = JSON.parse(localStorage.getItem(this.USUARIOS_KEY));
        if (!datos) return { exito: false, mensaje: 'Base de datos no encontrada' };

        const usuario = datos.usuarios.find(u => u.id === usuarioId);
        if (!usuario) return { exito: false, mensaje: 'Usuario no encontrado' };

        const passwordValida = await this.verificarPassword(passwordActual, usuario.password);
        if (!passwordValida) {
            return { exito: false, mensaje: 'La contraseña actual es incorrecta' };
        }

        if (!passwordNueva || passwordNueva.trim().length < 6) {
            return { exito: false, mensaje: 'La nueva contraseña debe tener al menos 6 caracteres' };
        }

        if (passwordNueva !== passwordNueva.trim() || /\s/.test(passwordNueva)) {
            return { exito: false, mensaje: 'La contraseña no puede tener espacios' };
        }

        usuario.password = await this.hashPassword(passwordNueva);
        localStorage.setItem(this.USUARIOS_KEY, JSON.stringify(datos));
        this.sincronizarADisco();

        return { exito: true, mensaje: 'Contraseña actualizada correctamente' };
    }

    obtenerUsuarios() {
        const datos = JSON.parse(localStorage.getItem(this.USUARIOS_KEY));
        return datos ? datos.usuarios : [];
    }

    obtenerUsuarioById(id) {
        const datos = JSON.parse(localStorage.getItem(this.USUARIOS_KEY));
        return datos ? datos.usuarios.find(u => u.id === id) : null;
    }

    necesitaSetup() {
        return this.pendienteSetup;
    }

    iniciarVerificadorTimeout() {
        setInterval(() => {
            if (!this.estaSesionActiva() && this.obtenerSesion()) {
                mostrarNotificacionSesionExpirada();
            }
        }, 60000);
    }

    registrarAccion(accion, detalles = '') {
        const sesion = this.obtenerSesion();
        if (!sesion) return;

        const auditoriaKey = 'almacen_auditoria';
        let auditoria = [];
        try {
            const data = localStorage.getItem(auditoriaKey);
            if (data) auditoria = JSON.parse(data);
        } catch (e) { auditoria = []; }

        auditoria.push({
            usuarios: sesion.usuario,
            accion: accion,
            detalles: detalles,
            fechaHora: new Date().toISOString(),
            ip: 'local'
        });

        if (auditoria.length > 1000) auditoria = auditoria.slice(-1000);
        localStorage.setItem(auditoriaKey, JSON.stringify(auditoria));
    }
}

const auth = new SistemaAutenticacion();

document.addEventListener('click', () => {
    auth.actualizarActividad();
});

function mostrarNotificacionSesionExpirada() {
    if (document.getElementById('notificacionSesion')) return;

    const notif = document.createElement('div');
    notif.id = 'notificacionSesion';
    notif.className = 'notificacion-sesion';
    notif.innerHTML = `
        <strong>⚠️ Sesión Expirada</strong><br>
        Tu sesión ha expirado por inactividad.<br>
        <button onclick="location.reload()">Volver a Login</button>
    `;
    document.body.appendChild(notif);
}
