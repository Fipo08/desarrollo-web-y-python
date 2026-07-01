/**
 * CAJA OPTIMIZADA - Funciones mejoradas del Control de Caja
 * Proporciona interfaz segura, clara y profesional
 */

// ==================== FUNCIONES DE ESTADO ====================

function actualizarEstadoCaja() {
    const estado = db.obtenerEstadoCaja();

    if (estado.abierta) {
        document.getElementById('estadoCajaSinAbrir').classList.add('hidden');
        document.getElementById('estadoCajaAbierta').classList.remove('hidden');

        // Actualizar KPIs
        const fechaApertura = new Date(estado.horaApertura);
        const hora = fechaApertura.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });
        document.getElementById('horaAperturaCaja').textContent = `Abierta desde: ${hora}`;

        db.actualizarSaldoCaja();
        document.getElementById('saldoCajaAbierta').textContent = formatearMoneda(estado.saldoActual);

        const ventasHoy = db.obtenerVentasByFecha(new Date());
        document.getElementById('ventasDiaAbierta').textContent = ventasHoy.length;

        // Calcular ingresos y egresos
        const movimientos = estado.movimientos || [];
        const totalIngresos = movimientos
            .filter(m => m.tipo === 'ingreso')
            .reduce((sum, m) => sum + m.monto, 0);
        const totalEgresos = movimientos
            .filter(m => m.tipo === 'egreso')
            .reduce((sum, m) => sum + m.monto, 0);

        document.getElementById('totalIngresos').textContent = formatearMoneda(totalIngresos);
        document.getElementById('totalEgresos').textContent = formatearMoneda(totalEgresos);

        cargarMovimientosCaja('todos');
        actualizarResumenCaja();
    } else {
        document.getElementById('estadoCajaSinAbrir').classList.remove('hidden');
        document.getElementById('estadoCajaAbierta').classList.add('hidden');

        // Mostrar último cierre
        const cierres = db.obtenerHistoricoCierres();
        const ultimoInfo = document.getElementById('ultimoCierreInfo');
        ultimoInfo.innerHTML = '';

        if (cierres.length > 0) {
            const ultimoCierre = cierres[cierres.length - 1];
            const fecha = new Date(ultimoCierre.fecha);
            const fechaStr = fecha.toLocaleDateString('es-ES');
            const horaStr = fecha.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });

            ultimoInfo.innerHTML = `
                <div class="cierre-fecha">${fechaStr}</div>
                <div class="cierre-detalle">${horaStr}</div>
                <div class="cierre-detalle">${ultimoCierre.ventasDelDia} venta(s) procesada(s)</div>
                <div class="cierre-saldo-wrapper">
                    <small>Saldo final</small><br>
                    <div class="cierre-saldo-valor">${formatearMoneda(ultimoCierre.saldoFinal)}</div>
                </div>
            `;
        }

        cargarHistoricoCierres();
    }
}

// ==================== ABRIR CAJA ====================

function abrirCajaForm() {
    document.getElementById('modalAbrirCaja').classList.remove('hidden');
    document.getElementById('montoInicial').focus();
}

function cerrarModalAbrir() {
    document.getElementById('modalAbrirCaja').classList.add('hidden');
    document.getElementById('montoInicial').value = '0';
}

function confirmarAbrirCaja() {
    const monto = parseFloat(document.getElementById('montoInicial').value) || 0;
    if (monto >= 0) {
        db.abrirCaja(monto);
        mostrarAlertaExito(`💵 Caja abierta con ${formatearMoneda(monto)}`);
        cerrarModalAbrir();
        actualizarEstadoCaja();
        actualizarSaldoCaja();
    }
}

// ==================== CERRAR CAJA ====================

function mostrarConfirmacionCierre() {
    const estado = db.obtenerEstadoCaja();
    if (!estado.abierta) return;

    const ventasHoy = db.obtenerVentasByFecha(new Date());
    document.getElementById('modalSaldoFinal').textContent = formatearMoneda(estado.saldoActual);
    document.getElementById('modalVentasDelDia').textContent = ventasHoy.length;
    document.getElementById('confirmDetalle').checked = false;
    document.getElementById('btnConfirmarCierre').disabled = true;

    document.getElementById('modalCierreCaja').classList.remove('hidden');
}

function cerrarModalCierre() {
    document.getElementById('modalCierreCaja').classList.add('hidden');
}

// Toggle del botón de confirmar
document.addEventListener('change', (e) => {
    if (e.target.id === 'confirmDetalle') {
        document.getElementById('btnConfirmarCierre').disabled = !e.target.checked;
    }
});

function confirmarCierre() {
    const cierre = db.cerrarCaja();
    mostrarAlertaExito(`✓ Caja cerrada. Saldo final: ${formatearMoneda(cierre.saldoFinal)}`);
    cerrarModalCierre();
    actualizarEstadoCaja();
    actualizarSaldoCaja();
}

// ==================== MOVIMIENTOS ====================

function seleccionarTipo(btn) {
    document.querySelectorAll('.tipo-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById('tipoMovimiento').value = btn.getAttribute('data-tipo');
}

function registrarMovimiento(event) {
    event.preventDefault();
    
    const tipo = document.getElementById('tipoMovimiento').value;
    const monto = parseFloat(document.getElementById('montoMovimiento').value);
    const concepto = document.getElementById('conceptoMovimiento').value.trim();

    if (!monto || monto <= 0 || !concepto) {
        alert('⚠️ Completa todos los campos correctamente');
        return;
    }

    db.registrarMovimientoCaja(tipo, monto, concepto);
    mostrarAlertaExito(`${tipo === 'ingreso' ? '💵' : '💸'} ${formatearMoneda(monto)} - ${concepto}`);

    document.getElementById('montoMovimiento').value = '';
    document.getElementById('conceptoMovimiento').value = '';
    document.getElementById('montoMovimiento').focus();

    db.actualizarSaldoCaja();
    const estado = db.obtenerEstadoCaja();
    document.getElementById('saldoCajaAbierta').textContent = formatearMoneda(estado.saldoActual);

    cargarMovimientosCaja('todos');
    actualizarResumenCaja();
}

function toggleFiltroMovimientos() {
    const filtro = document.getElementById('filtroMovimientos');
    filtro.classList.toggle('hidden');
}

function filtrarMovimientos(tipo) {
    cargarMovimientosCaja(tipo);
    
    // Actualizar botones de filtro
    document.querySelectorAll('.filtro-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.textContent.toLowerCase().includes(tipo.toLowerCase()) || tipo === 'todos') {
            if (btn.textContent.toLowerCase().includes(tipo.toLowerCase()) || btn.textContent.includes('Todos')) {
                btn.classList.add('active');
            }
        }
    });
}

function cargarMovimientosCaja(filtro = 'todos') {
    const estado = db.obtenerEstadoCaja();
    const contenedor = document.getElementById('movimientosCaja');
    contenedor.innerHTML = '';

    let movimientos = estado.movimientos || [];

    // Filtrar
    if (filtro === 'ingreso') {
        movimientos = movimientos.filter(m => m.tipo === 'ingreso');
    } else if (filtro === 'egreso') {
        movimientos = movimientos.filter(m => m.tipo === 'egreso');
    }

    if (movimientos.length === 0) {
        contenedor.innerHTML = '<div class="empty-state">Sin movimientos</div>';
        return;
    }

    movimientos.forEach(mov => {
        const div = document.createElement('div');
        div.className = `movimiento-item ${mov.tipo}`;
        const fecha = new Date(mov.fecha);
        const hora = fecha.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });

        const signo = mov.tipo === 'ingreso' ? '+' : '−';
        const color = mov.tipo === 'ingreso' ? 'verde' : 'rojo';

        const concepto = db.sanitizar(mov.concepto);
        div.innerHTML = `
            <div class="mov-info">
                <strong>${concepto}</strong><br>
                <small>${hora}</small>
            </div>
            <div class="mov-monto ${color}">
                ${signo}${formatearMoneda(mov.monto)}
            </div>
        `;
        contenedor.appendChild(div);
    });
}

function actualizarResumenCaja() {
    const estado = db.obtenerEstadoCaja();
    const movimientos = estado.movimientos || [];

    const totalIngresos = movimientos
        .filter(m => m.tipo === 'ingreso')
        .reduce((sum, m) => sum + m.monto, 0);
    const totalEgresos = movimientos
        .filter(m => m.tipo === 'egreso')
        .reduce((sum, m) => sum + m.monto, 0);
    const diferencia = totalIngresos - totalEgresos;

    document.getElementById('resumenIngresos').textContent = formatearMoneda(totalIngresos);
    document.getElementById('resumenEgresos').textContent = formatearMoneda(totalEgresos);
    document.getElementById('resumenDiferencia').textContent = formatearMoneda(diferencia);

    // Color del diferencia según sea positivo o negativo
    const diferenciaBadge = document.getElementById('resumenDiferencia').parentElement;
    if (diferencia < 0) {
        diferenciaBadge.style.color = 'var(--color-danger)';
    } else {
        diferenciaBadge.style.color = 'var(--color-success)';
    }
}

// ==================== HISTÓRICO ====================

function cargarHistoricoCierres() {
    const cierres = db.obtenerHistoricoCierres();
    const contenedor = document.getElementById('historicoCierres');
    contenedor.innerHTML = '';

    if (cierres.length === 0) {
        contenedor.innerHTML = '<p class="text-muted">Sin cierres registrados</p>';
        return;
    }

    cierres.slice(-10).reverse().forEach(cierre => {
        const div = document.createElement('div');
        div.className = 'cierre-item';
        const fecha = new Date(cierre.fecha);
        const fechaStr = fecha.toLocaleDateString('es-ES');
        const horaStr = fecha.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });

        div.innerHTML = `
            <div class="cierre-info">
                <strong>${fechaStr} • ${horaStr}</strong><br>
                <small>${cierre.ventasDelDia} venta(s)</small>
            </div>
            <div class="cierre-saldo">
                ${formatearMoneda(cierre.saldoFinal)}
            </div>
        `;
        contenedor.appendChild(div);
    });
}

document.addEventListener('DOMContentLoaded', () => {
    // Inicializar si la sección existe
    const cajaSection = document.getElementById('caja');
    if (cajaSection) {
        // El estado se actualiza al cambiar de tab en app.js
    }
});
