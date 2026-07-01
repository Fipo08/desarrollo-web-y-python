/**
 * APP.JS - Lógica Principal de la Aplicación
 * Gestiona UI, eventos y flujos de negocio
 */

// ====================  VARIABLES GLOBALES ====================
let productoSeleccionado = null;
let cantidadSeleccionada = 1;
let carrito = []; // Carrito de compras

// ====================  INICIALIZACIÓN ====================

document.addEventListener('DOMContentLoaded', () => {
    inicializarAutenticacion();
});

function inicializarAutenticacion() {
    // Verificar si existe una sesión activa
    if (auth.verificarSesion()) {
        // Sesión válida, mostrar la app
        mostrarApp();
        inicializarApp();
    } else {
        // Sin sesión, mostrar login
        mostrarLogin();
        configurarEventosLogin();
    }
}

function mostrarLogin() {
    document.getElementById('pantallaLogin').classList.remove('hidden');
    document.getElementById('main').classList.add('hidden');
}

function mostrarApp() {
    document.getElementById('pantallaLogin').classList.add('hidden');
    document.getElementById('main').classList.remove('hidden');
    actualizarInfoUsuario();
}

function actualizarInfoUsuario() {
    const sesion = auth.obtenerSesion();
    if (sesion) {
        const usuarioActual = document.getElementById('usuarioActual');
        usuarioActual.textContent = `Bienvenido, ${sesion.usuario}`;
        usuarioActual.classList.add('visible');
        document.querySelector('.btn-perfil').classList.add('visible');
        document.querySelector('.btn-logout').classList.add('visible');
    }
}

function configurarEventosLogin() {
    const formularioLogin = document.getElementById('formularioLogin');
    if (formularioLogin) {
        formularioLogin.addEventListener('submit', procesarLogin);
    }

    const formularioSetup = document.getElementById('formularioSetupForm');
    if (formularioSetup) {
        formularioSetup.addEventListener('submit', procesarSetup);
    }

    if (auth.necesitaSetup()) {
        mostrarSetup();
    }

    document.getElementById('usuarioInput').focus();
}

function mostrarSetup() {
    document.getElementById('formularioLogin').classList.add('hidden');
    document.getElementById('formularioSetup').classList.remove('hidden');
    document.getElementById('mensajeLogin').textContent = '';
    document.getElementById('mensajeLogin').className = '';
    document.getElementById('mensajeSetup').textContent = '';
    document.getElementById('mensajeSetup').className = '';
    document.getElementById('setupNombre').focus();
}

function resetearAdmin() {
    if (confirm('¿Restablecer administrador? Se borrarán todos los usuarios registrados.')) {
        localStorage.removeItem('almacen_usuarios_db');
        localStorage.removeItem('almacen_sesion_activa');
        location.reload();
    }
}

async function procesarSetup(e) {
    e.preventDefault();

    const nombre = document.getElementById('setupNombre').value.trim();
    const usuario = document.getElementById('setupUsuario').value.trim();
    const password = document.getElementById('setupPassword').value;
    const mensaje = document.getElementById('mensajeSetup');

    if (!nombre || !usuario || !password) {
        mensaje.textContent = 'Completa todos los campos';
        mensaje.className = 'error';
        return;
    }

    if (password !== password.trim() || /\s/.test(password)) {
        mensaje.textContent = 'La contraseña no puede contener espacios';
        mensaje.className = 'error';
        return;
    }

    if (password.length < 6) {
        mensaje.textContent = 'La contraseña debe tener al menos 6 caracteres';
        mensaje.className = 'error';
        return;
    }

    const resultado = await auth.setupAdmin(nombre, usuario, password);

    if (resultado.exito) {
        mensaje.textContent = '✓ Administrador creado. Iniciando sesión...';
        mensaje.className = 'exito';

        const loginResultado = await auth.login(usuario, password);
        setTimeout(() => {
            if (loginResultado.exito) {
                document.getElementById('formularioLogin').classList.remove('hidden');
                document.getElementById('formularioSetup').classList.add('hidden');
                mostrarApp();
                inicializarApp();
            }
        }, 1000);
    } else {
        mensaje.textContent = resultado.mensaje;
        mensaje.className = 'error';
    }
}

async function procesarLogin(e) {
    e.preventDefault();
    
    const usuario = document.getElementById('usuarioInput').value.trim();
    const password = document.getElementById('passwordInput').value;

    if (!usuario || !password) {
        mostrarMensajeLogin('Por favor completa todos los campos', 'error');
        return;
    }

    if (password !== password.trim() || /\s/.test(password)) {
        mostrarMensajeLogin('La contraseña no puede contener espacios', 'error');
        document.getElementById('passwordInput').value = '';
        return;
    }

    const resultado = await auth.login(usuario, password);
    
    if (resultado.exito) {
        mostrarMensajeLogin('✓ Iniciando sesión...', 'exito');
        setTimeout(() => {
            document.getElementById('usuarioInput').value = '';
            document.getElementById('passwordInput').value = '';
            const msg = document.getElementById('mensajeLogin');
            msg.classList.remove('error', 'exito');
            msg.style.display = 'none';
            
            mostrarApp();
            inicializarApp();
        }, 1000);
    } else {
        mostrarMensajeLogin(resultado.mensaje, 'error');
        document.getElementById('passwordInput').value = '';
        document.getElementById('usuarioInput').focus();

        if (resultado.mensaje.includes('No hay usuarios registrados')) {
            mostrarSetup();
        }
    }
}

function mostrarMensajeLogin(texto, tipo) {
    const mensaje = document.getElementById('mensajeLogin');
    mensaje.textContent = texto;
    mensaje.className = tipo;
}

function inicializarApp() {
    actualizarFecha();
    actualizarSaldoCaja();
    cargarVentasRecientes();
    configurarEventos();
    configurarEventosAutenticacion();
    
    // Actualizar cada segundo
    setInterval(actualizarFecha, 1000);
}

// ====================  CONFIGURACIÓN EVENTOS AUTENTICACIÓN ====================

function configurarEventosAutenticacion() {
    // Botón de perfil
    const btnPerfil = document.querySelector('.btn-perfil');
    if (btnPerfil) {
        btnPerfil.addEventListener('click', abrirMenuPerfil);
    }

    // Botón de logout
    const btnLogout = document.querySelector('.btn-logout');
    if (btnLogout) {
        btnLogout.addEventListener('click', cerrarSesion);
    }

    // Menú de perfil
    const menuPerfil = document.getElementById('menuPerfil');
    if (menuPerfil) {
        menuPerfil.addEventListener('click', (e) => {
            if (e.target.textContent.includes('Contraseña')) {
                abrirCambioPassword();
            } else if (e.target.textContent.includes('Información')) {
                abrirInfoUsuario();
            }
        });
    }

    // Cerrar menú al hacer clic fuera
    document.addEventListener('click', (e) => {
        const menuPerfil = document.getElementById('menuPerfil');
        const btnPerfil = document.querySelector('.btn-perfil');
        if (menuPerfil && btnPerfil && !menuPerfil.contains(e.target) && !btnPerfil.contains(e.target)) {
            menuPerfil.classList.add('hidden');
        }
    });

    // Modales
    configurarEventosModales();
}

function abrirMenuPerfil() {
    const menuPerfil = document.getElementById('menuPerfil');
    menuPerfil.classList.toggle('hidden');
}

function cerrarSesion() {
    if (confirm('¿Estás seguro de que deseas cerrar sesión?')) {
        auth.logout();
        document.getElementById('usuarioActual').classList.remove('visible');
        document.querySelector('.btn-perfil').classList.remove('visible');
        document.querySelector('.btn-logout').classList.remove('visible');
        mostrarLogin();
        document.getElementById('menuPerfil').classList.add('hidden');
        configurarEventosLogin();
    }
}

function abrirCambioPassword() {
    document.getElementById('modalCambiarPassword').classList.remove('hidden');
    document.getElementById('menuPerfil').classList.add('hidden');
}

function cerrarCambioPassword() {
    document.getElementById('modalCambiarPassword').classList.add('hidden');
    document.getElementById('formularioCambioPassword').reset();
    document.getElementById('mensajePassword').classList.remove('error', 'exito');
}

function abrirInfoUsuario() {
    const sesion = auth.obtenerSesion();
    if (sesion) {
        document.getElementById('usuarioNombre').textContent = sesion.usuario;
        document.getElementById('usuarioRol').textContent = sesion.rol || 'administrador';
        document.getElementById('usuarioFecha').textContent = new Date(sesion.fecha_creacion).toLocaleDateString('es-ES');
    }
    document.getElementById('modalInfoUsuario').classList.remove('hidden');
    document.getElementById('menuPerfil').classList.add('hidden');
}

function cerrarInfoUsuario() {
    document.getElementById('modalInfoUsuario').classList.add('hidden');
}

function procesarCambioPassword(e) {
    e.preventDefault();

    const passwordActual = document.getElementById('passwordActual').value;
    const passwordNueva = document.getElementById('passwordNueva').value;
    const passwordConfirmar = document.getElementById('passwordConfirmar').value;
    const mensaje = document.getElementById('mensajePassword');

    if (!passwordActual || !passwordNueva || !passwordConfirmar) {
        mostrarMensajePassword('Por favor completa todos los campos', 'error');
        return;
    }

    if (passwordNueva !== passwordConfirmar) {
        mostrarMensajePassword('Las contraseñas nuevas no coinciden', 'error');
        return;
    }

    if (passwordNueva.length < 6) {
        mostrarMensajePassword('La contraseña debe tener al menos 6 caracteres', 'error');
        return;
    }

    const resultado = auth.cambiarPassword(passwordActual, passwordNueva);
    
    if (resultado.exito) {
        mostrarMensajePassword('✓ Contraseña actualizada satisfactoriamente', 'exito');
        setTimeout(() => {
            cerrarCambioPassword();
        }, 1500);
    } else {
        mostrarMensajePassword(resultado.mensaje, 'error');
    }
}

function mostrarMensajePassword(texto, tipo) {
    const mensaje = document.getElementById('mensajePassword');
    mensaje.textContent = texto;
    mensaje.className = tipo;
}

function configurarEventosModales() {
    // Modal cambiar contraseña
    const modalPassword = document.getElementById('modalCambiarPassword');
    if (modalPassword) {
        const btnCerrarPassword = modalPassword.querySelector('.btn-cerrar');
        if (btnCerrarPassword) {
            btnCerrarPassword.addEventListener('click', cerrarCambioPassword);
        }

        const formularioPassword = document.getElementById('formularioCambioPassword');
        if (formularioPassword) {
            formularioPassword.addEventListener('submit', procesarCambioPassword);
        }
    }

    // Modal info usuario
    const modalInfo = document.getElementById('modalInfoUsuario');
    if (modalInfo) {
        const btnCerrarInfo = modalInfo.querySelector('.btn-cerrar');
        if (btnCerrarInfo) {
            btnCerrarInfo.addEventListener('click', cerrarInfoUsuario);
        }
    }

    // Cerrar modales al hacer clic en el overlay
    document.querySelectorAll('.modal-overlay').forEach(overlay => {
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) {
                overlay.classList.add('hidden');
            }
        });
    });
}

// ====================  CONFIGURACIÓN DE EVENTOS ====================

function configurarEventos() {
    // Tabs
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', (e) => cambiarTab(e.target.dataset.tab));
    });

    // Búsqueda y escaneo de productos en venta rápida
    const buscarInput = document.getElementById('buscarProducto');
    if (buscarInput) {
        buscarInput.addEventListener('input', (e) => {
            mostrarProductosBusqueda(e.target.value);
        });

        // Escaneo: cuando se presiona Enter, agregar automáticamente
        buscarInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                const texto = e.target.value.trim();
                if (texto.length > 0) {
                    const productos = db.buscarProductos(texto);
                    if (productos.length === 1) {
                        agregarAlCarrito(productos[0]);
                    } else if (productos.length > 1) {
                        // Si hay múltiples resultados, mostrar lista
                        mostrarProductosBusqueda(texto);
                    }
                }
            }
        });
    }

    // Atajos de teclado (F1 enfoque búsqueda, F2 finalizar)
    document.addEventListener('keydown', (e) => {
        if (e.key === 'F1') {
            e.preventDefault();
            document.getElementById('buscarProducto').focus();
        }
        if (e.key === 'F2') {
            e.preventDefault();
            document.getElementById('btnConfirmarVenta').click();
        }
    });

    // Período de reporte
    document.getElementById('periodoReporte').addEventListener('change', (e) => {
        if (e.target.value === 'custom') {
            document.getElementById('rangoCustom').style.display = 'flex';
        } else {
            document.getElementById('rangoCustom').style.display = 'none';
            actualizarReporte();
        }
    });
}

// ====================  NAVEGACIÓN ====================

function cambiarTab(tabName) {
    // Ocultar todas las secciones
    document.querySelectorAll('.tab-content').forEach(section => {
        section.classList.remove('active');
    });

    // Desactivar todos los botones
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });

    // Mostrar sección activa
    document.getElementById(tabName).classList.add('active');
    
    // Activar botón correspondiente
    document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');

    // Actualizar contenido según la sección
    if (tabName === 'productos') {
        cargarListaProductos();
    } else if (tabName === 'inventario') {
        actualizarTablaInventario();
    } else if (tabName === 'clientes') {
        cargarListaClientes();
    } else if (tabName === 'caja') {
        actualizarEstadoCaja();
    } else if (tabName === 'reportes') {
        actualizarReporte();
    }
}

// ====================  ACTUALIZAR UI ====================

function actualizarFecha() {
    const ahora = new Date();
    const opciones = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    };
    document.getElementById('fechaActual').textContent = ahora.toLocaleDateString('es-ES', opciones);
}

function actualizarSaldoCaja() {
    const estado = db.obtenerEstadoCaja();
    document.getElementById('cajaActual').textContent = formatearMoneda(estado.saldoActual);
}

// ====================  MÓDULO 1: VENTA RÁPIDA CON CARRITO ====================

function mostrarProductosBusqueda(texto) {
    const contenedor = document.getElementById('listaProductosBusqueda');
    contenedor.innerHTML = '';

    if (texto.length < 1) return;

    const productos = db.buscarProductos(texto);
    
    productos.forEach(prod => {
        const div = document.createElement('div');
        div.className = 'dropdown-item';
        const nombre = db.sanitizar(prod.nombre);
        const codigo = prod.codigo ? db.sanitizar(prod.codigo) : '';
        div.innerHTML = `
            <strong>${nombre}</strong><br>
            <small>${codigo ? 'Código: ' + codigo : ''} | Stock: ${prod.stock} | ${formatearMoneda(prod.precioVenta)}</small>
        `;
        div.onclick = () => agregarAlCarrito(prod);
        contenedor.appendChild(div);
    });

    if (productos.length === 0) {
        contenedor.innerHTML = '<div class="dropdown-item disabled">No hay productos</div>';
    }
}

function agregarAlCarrito(producto) {
    if (producto.stock < 1) {
        alert('❌ Producto sin stock disponible');
        return;
    }

    // Buscar si el producto ya está en el carrito
    const itemExistente = carrito.find(item => item.id === producto.id);
    
    if (itemExistente) {
        // Aumentar cantidad si ya existe
        if (itemExistente.cantidad < producto.stock) {
            itemExistente.cantidad++;
        } else {
            alert('❌ No hay más stock disponible');
            return;
        }
    } else {
        // Agregar nuevo item al carrito
        carrito.push({
            id: producto.id,
            nombre: producto.nombre,
            codigo: producto.codigo,
            precioVenta: producto.precioVenta,
            stock: producto.stock,
            cantidad: 1
        });
    }

    // Limpiar búsqueda
    const searchInput = document.getElementById('buscarProducto');
    searchInput.value = '';
    document.getElementById('listaProductosBusqueda').innerHTML = '';

    // feedback visual breve en el input
    searchInput.classList.add('added');
    setTimeout(() => searchInput.classList.remove('added'), 500);

    // Actualizar UI
    actualizarCarrito();
    document.getElementById('buscarProducto').focus();

    // Mostrar notificación
    mostrarAlertaExito(`✓ ${producto.nombre} agregado al carrito`);
}

function actualizarCarrito() {
    const contenedor = document.getElementById('carritoItems');
    const noHayItems = carrito.length === 0;

    if (noHayItems) {
        contenedor.innerHTML = '<div class="carrito-vacio"><p>Escanea productos para agregarlos</p></div>';
        document.getElementById('btnLimpiarCarrito').style.display = 'none';
        document.getElementById('btnConfirmarVenta').style.display = 'none';
    } else {
        contenedor.innerHTML = carrito.map((item, index) => {
            const nombre = db.sanitizar(item.nombre);
            const codigo = item.codigo ? db.sanitizar(item.codigo) : '';
            return `
            <div class="carrito-item">
                <div class="carrito-item-info">
                    <div class="carrito-item-nombre">${nombre}</div>
                    <div class="carrito-item-detalle">
                        ${codigo ? 'Código: ' + codigo + ' | ' : ''}
                        ${formatearMoneda(item.precioVenta)} c/u
                    </div>
                </div>
                <div class="carrito-item-controles">
                    <div class="carrito-item-cantidad">
                        <button class="btn-sm" onclick="modificarCantidadCarrito(${index}, -1)">−</button>
                        <input type="number" value="${item.cantidad}" min="1" max="${item.stock}"
                               onchange="actualizarCantidadCarrito(${index}, this.value)">
                        <button class="btn-sm" onclick="modificarCantidadCarrito(${index}, 1)">+</button>
                    </div>
                    <div class="carrito-item-precio">${formatearMoneda(item.precioVenta * item.cantidad)}</div>
                    <button class="carrito-item-eliminar" onclick="eliminarDelCarrito(${index})">🗑️ Quitar</button>
                </div>
            </div>
        `}).join('');

        document.getElementById('btnLimpiarCarrito').style.display = 'block';
        document.getElementById('btnConfirmarVenta').style.display = 'block';
    }

    actualizarResumenCarrito();
}

function modificarCantidadCarrito(index, cambio) {
    const item = carrito[index];
    const nuevaCantidad = Math.max(1, Math.min(item.stock, item.cantidad + cambio));
    carrito[index].cantidad = nuevaCantidad;
    actualizarCarrito();
}

function actualizarCantidadCarrito(index, nuevaCantidad) {
    const cantidad = parseInt(nuevaCantidad) || 1;
    const item = carrito[index];
    item.cantidad = Math.max(1, Math.min(item.stock, cantidad));
    actualizarCarrito();
}

function eliminarDelCarrito(index) {
    const itemEliminado = carrito[index];
    carrito.splice(index, 1);
    mostrarAlertaExito(`✓ ${itemEliminado.nombre} removido del carrito`);
    actualizarCarrito();
}

function actualizarResumenCarrito() {
    const subtotal = carrito.reduce((sum, item) => sum + (item.precioVenta * item.cantidad), 0);
    const cantidadItems = carrito.reduce((sum, item) => sum + item.cantidad, 0);

    document.getElementById('carritoSubtotal').textContent = formatearMoneda(subtotal);
    document.getElementById('carritoCantidad').textContent = cantidadItems;
    document.getElementById('carritoTotal').textContent = formatearMoneda(subtotal);
}

function limpiarCarrito() {
    if (carrito.length === 0) return;
    
    if (confirm('¿Deseas limpiar el carrito?')) {
        carrito = [];
        actualizarCarrito();
        mostrarAlertaExito('✓ Carrito limpiado');
    }
}

function mostrarSelectorPago() {
    const contenedor = document.getElementById('carritoItems');
    const totalVenta = carrito.reduce((sum, item) => sum + (item.precioVenta * item.cantidad), 0);

    const overlay = document.createElement('div');
    overlay.className = 'modal-overlay';
    overlay.id = 'modalSelectorPago';
    overlay.innerHTML = `
        <div class="modal-content" style="max-width: 400px;">
            <div class="modal-header">
                <h3>🧾 Seleccionar Método de Pago</h3>
            </div>
            <div class="modal-body">
                <p style="text-align:center;font-size:1.2em;margin-bottom:16px;">
                    Total: <strong>${db.sanitizar(formatearMoneda(totalVenta))}</strong>
                </p>
                <div class="tipo-toggle" style="flex-direction:column;gap:8px;">
                    <button class="tipo-btn active" data-metodo="efectivo" onclick="seleccionarMetodoPago(this)">
                        💵 Efectivo
                    </button>
                    <button class="tipo-btn" data-metodo="debito" onclick="seleccionarMetodoPago(this)">
                        💳 Débito
                    </button>
                    <button class="tipo-btn" data-metodo="credito" onclick="seleccionarMetodoPago(this)">
                        💳 Crédito
                    </button>
                    <button class="tipo-btn" data-metodo="fiado" onclick="seleccionarMetodoPago(this)">
                        📝 Fiado
                    </button>
                </div>
                <div id="selectorClienteFiado" class="hidden" style="margin-top:12px;">
                    <label>Cliente:</label>
                    <select id="selectClienteFiado" class="input-md" style="width:100%;margin-top:4px;">
                        ${db.obtenerClientes().map(c => `<option value="${c.id}">${db.sanitizar(c.nombre)} (CLP ${Math.round(c.deuda || 0).toLocaleString('es-CL')})</option>`).join('')}
                    </select>
                </div>
            </div>
            <div class="modal-footer">
                <button class="btn-secondary" onclick="cerrarSelectorPago()">Cancelar</button>
                <button class="btn-primary btn-lg" onclick="confirmarVentaConPago()">Confirmar Venta</button>
            </div>
        </div>
    `;
    document.body.appendChild(overlay);
}

function seleccionarMetodoPago(btn) {
    document.querySelectorAll('#modalSelectorPago .tipo-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const metodo = btn.getAttribute('data-metodo');
    const divCliente = document.getElementById('selectorClienteFiado');
    if (divCliente) {
        if (metodo === 'fiado') {
            divCliente.classList.remove('hidden');
        } else {
            divCliente.classList.add('hidden');
        }
    }
}

function cerrarSelectorPago() {
    const modal = document.getElementById('modalSelectorPago');
    if (modal) modal.remove();
}

function confirmarVentaConPago() {
    const btnActivo = document.querySelector('#modalSelectorPago .tipo-btn.active');
    if (!btnActivo) {
        mostrarAlertaExito('Selecciona un método de pago', true);
        return;
    }
    const metodo = btnActivo.getAttribute('data-metodo');

    if (metodo === 'fiado') {
        const selectCliente = document.getElementById('selectClienteFiado');
        if (!selectCliente || !selectCliente.value) {
            mostrarAlertaExito('Selecciona un cliente para fiado', true);
            return;
        }
    }

    ejecutarVenta(metodo);
}

function ejecutarVenta(metodo) {
    let ventasExitosas = 0;
    const totalVenta = carrito.reduce((sum, item) => sum + (item.precioVenta * item.cantidad), 0);
    const clienteId = metodo === 'fiado' ? document.getElementById('selectClienteFiado').value : null;

    carrito.forEach(item => {
        const venta = {
            productoId: item.id,
            productoNombre: item.nombre,
            cantidad: item.cantidad,
            precioUnitario: item.precioVenta,
            total: item.precioVenta * item.cantidad,
            metodo: metodo,
            clienteId: clienteId
        };
        db.registrarVenta(venta);
        ventasExitosas++;
    });

    actualizarSaldoCaja();
    cargarVentasRecientes();
    cerrarSelectorPago();
    mostrarAlertaExito(`✓ Venta completada: ${ventasExitosas} producto(s) - Total: ${formatearMoneda(totalVenta)}`);

    carrito = [];
    document.getElementById('buscarProducto').focus();
    actualizarCarrito();
}

function completarVenta() {
    if (carrito.length === 0) {
        mostrarAlertaExito('El carrito está vacío', true);
        return;
    }
    mostrarSelectorPago();
}

function limpiarProductoSeleccionado() {
    // Función mantenida para compatibilidad
}

function limpiarVenta() {
    limpiarCarrito();
}

function cargarVentasRecientes() {
    const ventas = db.obtenerVentasRecientes(5);
    const contenedor = document.getElementById('ventasRecientes');
    contenedor.innerHTML = '';

    if (ventas.length === 0) {
        contenedor.innerHTML = '<p class="text-muted">Sin ventas registradas</p>';
        return;
    }

    ventas.forEach(venta => {
        const div = document.createElement('div');
        div.className = 'venta-reciente-item';
        const fecha = new Date(venta.fecha);
        const hora = fecha.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });
        
        let metodoBadge = '';
        if (venta.metodo === 'efectivo') metodoBadge = '💵';
        else if (venta.metodo === 'debate' || venta.metodo === 'debito') metodoBadge = '💳';
        else if (venta.metodo === 'credito') metodoBadge = '💳';
        else if (venta.metodo === 'fiado') metodoBadge = '📝';

        div.innerHTML = `
            <div class="reciente-info">
                <strong>${venta.productoNombre}</strong><br>
                <small>${hora} - ${venta.cantidad}x</small>
            </div>
            <div class="reciente-total">
                ${metodoBadge} $${venta.total}
            </div>
        `;
        contenedor.appendChild(div);
    });
}

// ====================  MÓDULO 2: PRODUCTOS ====================

function mostrarFormProducto() {
    document.getElementById('formProductoContainer').classList.remove('hidden');
}

function ocultarFormProducto() {
    document.getElementById('formProductoContainer').classList.add('hidden');
    limpiarFormProducto();
}

function limpiarFormProducto() {
    document.getElementById('prodNombre').value = '';
    document.getElementById('prodCodigo').value = '';
    document.getElementById('prodPrecioCompra').value = '';
    document.getElementById('prodPrecioVenta').value = '';
    document.getElementById('prodStock').value = '';
    document.getElementById('prodStockMin').value = '5';
}

function guardarProducto(event) {
    event.preventDefault();

    const producto = {
        nombre: document.getElementById('prodNombre').value.trim(),
        codigo: document.getElementById('prodCodigo').value.trim() || null,
        precioCompra: parseFloat(document.getElementById('prodPrecioCompra').value),
        precioVenta: parseFloat(document.getElementById('prodPrecioVenta').value),
        stock: parseInt(document.getElementById('prodStock').value),
        stockMin: parseInt(document.getElementById('prodStockMin').value) || 5
    };

    if (!producto.nombre || producto.precioVenta < producto.precioCompra) {
        alert('Verifica los datos. El precio de venta debe ser mayor al costo.');
        return;
    }

    db.agregarProducto(producto);
    mostrarAlertaExito(`Producto "${producto.nombre}" agregado`);
    ocultarFormProducto();
    cargarListaProductos();
}

function cargarListaProductos() {
    const productos = db.obtenerProductos();
    const tbody = document.getElementById('cuerpoTablaProductos');
    tbody.innerHTML = '';

    if (productos.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" class="text-center">Sin productos. Agrega el primero.</td></tr>';
        return;
    }

    productos.forEach(prod => {
        const fila = document.createElement('tr');
        const gananciaUnit = prod.precioVenta - prod.precioCompra;
        const alertaStock = prod.stock <= prod.stockMin ? 'fila-alerta' : '';
        fila.className = alertaStock;

        fila.innerHTML = `
            <td><strong>${prod.nombre}</strong></td>
            <td>${prod.codigo || '—'}</td>
            <td class="${prod.stock === 0 ? 'alerta' : ''}">${prod.stock}</td>
            <td>${formatearMoneda(prod.precioCompra)}</td>
            <td>${formatearMoneda(prod.precioVenta)}</td>
            <td>${formatearMoneda(gananciaUnit)}</td>
            <td>
                <button class="btn-xs" onclick="editarProducto('${prod.id}')">✎</button>
                <button class="btn-xs btn-danger" onclick="confirmarEliminarProducto('${prod.id}', '${prod.nombre}')">🗑️</button>
            </td>
        `;
        tbody.appendChild(fila);
    });
}

function editarProducto(id) {
    alert('Función de edición en desarrollo');
    // TODO: Implementar edición
}

function confirmarEliminarProducto(id, nombre) {
    if (confirm(`¿Eliminar producto "${nombre}"? Esta acción no se puede deshacer.`)) {
        db.eliminarProducto(id);
        mostrarAlertaExito(`Producto eliminado`);
        cargarListaProductos();
    }
}

// ====================  MÓDULO 3: INVENTARIO ====================

function actualizarTablaInventario() {
    const productos = db.obtenerProductos();
    const tbody = document.getElementById('cuerpoTablaInventario');
    tbody.innerHTML = '';

    if (productos.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" class="text-center">Sin productos</td></tr>';
        return;
    }

    productos.forEach(prod => {
        const fila = document.createElement('tr');
        const alertaStock = prod.stock <= prod.stockMin;
        
        fila.className = alertaStock ? 'fila-alerta' : '';
        fila.innerHTML = `
            <td><strong>${prod.nombre}</strong></td>
            <td>${prod.codigo || '—'}</td>
            <td class="${prod.stock === 0 ? 'alerta' : ''}">${prod.stock}</td>
            <td>${formatearMoneda(prod.precioCompra)}</td>
            <td>${prod.stockMin}</td>
            <td>
                <button class="btn-xs" onclick="abrirAjusteStock('${prod.id}')">Ajustar</button>
            </td>
        `;
        tbody.appendChild(fila);
    });

    // Mostrar alertas
    const alertas = document.getElementById('alertasInventario');
    alertas.innerHTML = '';

    const productosAgotados = db.obtenerProductosAgotados();
    const productosBaratos = db.obtenerProductosBajoStock().filter(p => p.stock > 0);

    if (productosAgotados.length > 0) {
        const divAlerta = document.createElement('div');
        divAlerta.className = 'alerta alerta-importante';
        divAlerta.innerHTML = `
            <strong>🚨 Productos Agotados (${productosAgotados.length}):</strong><br>
            ${productosAgotados.map(p => p.nombre).join(', ')}
        `;
        alertas.appendChild(divAlerta);
    }

    if (productosBaratos.length > 0) {
        const divAlerta = document.createElement('div');
        divAlerta.className = 'alerta alerta-advertencia';
        divAlerta.innerHTML = `
            <strong>⚠️ Stock Bajo (${productosBaratos.length}):</strong><br>
            ${productosBaratos.map(p => p.nombre).join(', ')}
        `;
        alertas.appendChild(divAlerta);
    }
}

function abrirAjusteStock(productoId) {
    const producto = db.obtenerProductoById(productoId);
    const nuevoStock = prompt(`Ajustar stock de "${producto.nombre}"\nStock actual: ${producto.stock}\n\nNuevo stock:`, producto.stock.toString());
    
    if (nuevoStock !== null) {
        const cantidad = parseInt(nuevoStock);
        if (!isNaN(cantidad) && cantidad >= 0) {
            db.actualizarProducto(productoId, { stock: cantidad });
            actualizarTablaInventario();
            mostrarAlertaExito('Stock actualizado');
        }
    }
}

function aplicarFiltroInventario() {
    const filtro = document.getElementById('filtroInventario').value;
    let productos = db.obtenerProductos();

    if (filtro === 'bajo') {
        productos = db.obtenerProductosBajoStock();
    } else if (filtro === 'agotado') {
        productos = db.obtenerProductosAgotados();
    }

    const tbody = document.getElementById('cuerpoTablaInventario');
    tbody.innerHTML = '';

    productos.forEach(prod => {
        const fila = document.createElement('tr');
        const alertaStock = prod.stock <= prod.stockMin;
        
        fila.className = alertaStock ? 'fila-alerta' : '';
        fila.innerHTML = `
            <td><strong>${prod.nombre}</strong></td>
            <td>${prod.codigo || '—'}</td>
            <td class="${prod.stock === 0 ? 'alerta' : ''}">${prod.stock}</td>
            <td>${formatearMoneda(prod.precioCompra)}</td>
            <td>${prod.stockMin}</td>
            <td>
                <button class="btn-xs" onclick="abrirAjusteStock('${prod.id}')">Ajustar</button>
            </td>
        `;
        tbody.appendChild(fila);
    });
}

// ==================== EXPORTAR INVENTARIO ====================

function descargarInventario() {
    const productos = db.obtenerProductos();
    if (productos.length === 0) {
        mostrarAlertaExito('No hay productos para descargar');
        return;
    }

    let html = `<table>
<tr><th>Nombre</th><th>Código</th><th>Stock</th><th>Precio Compra</th><th>Precio Venta</th><th>Stock Mínimo</th><th>Categoría</th></tr>`;
    productos.forEach(p => {
        const nombre = db.sanitizar(p.nombre || '');
        const codigo = db.sanitizar(p.codigo || '');
        const categoria = db.sanitizar(p.categoria || '');
        html += `<tr><td>${nombre}</td><td>${codigo}</td><td>${p.stock}</td><td>${p.precioCompra}</td><td>${p.precioVenta}</td><td>${p.stockMin || ''}</td><td>${categoria}</td></tr>`;
    });
    html += `</table>`;

    const blob = new Blob([html], { type: 'application/vnd.ms-excel;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `inventario_${new Date().toISOString().slice(0,10)}.xls`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

// ====================  MÓDULO 4: CLIENTES FIADOS ====================

function mostrarFormCliente() {
    document.getElementById('formClienteContainer').classList.remove('hidden');
}

function ocultarFormCliente() {
    document.getElementById('formClienteContainer').classList.add('hidden');
    limpiarFormCliente();
}

function limpiarFormCliente() {
    document.getElementById('clienteNombre').value = '';
    document.getElementById('clienteTelefono').value = '';
    document.getElementById('clienteDireccion').value = '';
}

function guardarCliente(event) {
    event.preventDefault();

    const cliente = {
        nombre: document.getElementById('clienteNombre').value.trim(),
        telefono: document.getElementById('clienteTelefono').value.trim(),
        direccion: document.getElementById('clienteDireccion').value.trim() || null
    };

    if (!cliente.nombre || !cliente.telefono) {
        alert('Nombre y teléfono son requeridos');
        return;
    }

    db.agregarCliente(cliente);
    mostrarAlertaExito(`Cliente "${cliente.nombre}" agregado`);
    ocultarFormCliente();
    cargarListaClientes();
}

function cargarListaClientes() {
    const clientes = db.obtenerClientes();
    const contenedor = document.getElementById('listaClientes');
    contenedor.innerHTML = '';

    if (clientes.length === 0) {
        contenedor.innerHTML = '<p class="text-muted">Sin clientes fiados registrados</p>';
        return;
    }

    clientes.forEach(cliente => {
        let estadoDeuda = 'sin-deuda';
        let icono = '✓';

        if (cliente.deuda && cliente.deuda > 0) {
            estadoDeuda = 'con-deuda';
            icono = '⚠️';
        }

        const div = document.createElement('div');
        div.className = `cliente-card ${estadoDeuda}`;

        div.innerHTML = `
            <div class="cliente-header">
                <h4>${cliente.nombre}</h4>
                <span class="deuda-badge">${icono} CLP ${Math.round(cliente.deuda || 0).toLocaleString('es-CL')}</span>
            </div>
            <div class="cliente-body">
                <p><strong>Teléfono:</strong> ${cliente.telefono}</p>
                <p><strong>Dirección:</strong> ${cliente.direccion || 'No registrada'}</p>
                <p><strong>Compras:</strong> ${cliente.compras || 0}</p>
            </div>
            <div class="cliente-footer">
                <button class="btn-sm" onclick="verHistorialCliente('${cliente.id}')">📋 Historial</button>
                ${cliente.deuda > 0 ? `<button class="btn-sm" onclick="abrirRegistroPago('${cliente.id}')">💵 Pago</button>` : ''}
            </div>
        `;
        contenedor.appendChild(div);
    });
}

function verHistorialCliente(clienteId) {
    // TODO: Implementar visualización de historial completo
    alert('Función en desarrollo');
    const cliente = db.obtenerClienteById(clienteId);
    console.log(cliente);
}

function abrirRegistroPago(clienteId) {
    const cliente = db.obtenerClienteById(clienteId);
    const monto = prompt(`Registrar pago para "${cliente.nombre}"\nDeuda actual: CLP ${Math.round(cliente.deuda).toLocaleString('es-CL')}\n\nMonto a pagar:`, cliente.deuda.toString());

    if (monto !== null) {
        const cantidad = parseFloat(monto);
        if (!isNaN(cantidad) && cantidad > 0) {
            if (cantidad > cliente.deuda) {
                alert(`El monto supera la deuda (CLP ${Math.round(cliente.deuda).toLocaleString('es-CL')})`);
                return;
            }
            db.registrarPagoCliente(clienteId, cantidad);
            mostrarAlertaExito(`Pago de $${cantidad} registrado`);
            cargarListaClientes();
        }
    }
}

// ====================  MÓDULO 5: CAJA ====================
// Nota: Las funciones optimizadas están en caja-optimizada.js
// Estas son funciones de compatibilidad o fallback

function registrarMovimiento() {
    const tipo = document.getElementById('tipoMovimiento').value;
    const monto = parseFloat(document.getElementById('montoMovimiento').value);
    const concepto = document.getElementById('conceptoMovimiento').value;

    if (!monto || monto <= 0 || !concepto) {
        alert('⚠️ Completa todos los campos');
        return;
    }

    db.registrarMovimientoCaja(tipo, monto, concepto);
    mostrarAlertaExito(`${tipo === 'ingreso' ? '💵' : '💸'} ${formatearMoneda(monto)} - ${concepto}`);

    document.getElementById('montoMovimiento').value = '';
    document.getElementById('conceptoMovimiento').value = '';

    db.actualizarSaldoCaja();
    document.getElementById('saldoCajaAbierta').textContent = formatearMoneda(db.obtenerEstadoCaja().saldoActual);
    cargarMovimientosCaja('todos');
}

// ====================  MÓDULO 6: REPORTES ====================

// ====================  UTILIDADES ====================

function formatearMoneda(numero) {
    if (isNaN(numero)) return 'CLP 0';
    var n = parseFloat(numero);
    return 'CLP ' + Math.round(n).toLocaleString('es-CL');
}

function mostrarAlertaExito(mensaje) {
    // Crear elemento temporal de alerta
    const alerta = document.createElement('div');
    alerta.className = 'alerta-flotante exito';
    alerta.textContent = mensaje;
    document.body.appendChild(alerta);

    setTimeout(() => {
        alerta.classList.add('mostrar');
    }, 10);

    setTimeout(() => {
        alerta.classList.remove('mostrar');
        setTimeout(() => alerta.remove(), 300);
    }, 3000);
}

function mostrarModal(titulo, mensaje, callback) {
    document.getElementById('modalTitulo').textContent = titulo;
    document.getElementById('modalMensaje').textContent = mensaje;
    document.getElementById('modalConfirmacion').classList.remove('hidden');
    
    window.confirmarModalCallback = callback;
}

function confirmarModal() {
    if (window.confirmarModalCallback) {
        window.confirmarModalCallback();
    }
    cerrarModal();
}

function cerrarModal() {
    document.getElementById('modalConfirmacion').classList.add('hidden');
}

// Inicializar app cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    inicializarApp();
    cargarListaProductos();
});
