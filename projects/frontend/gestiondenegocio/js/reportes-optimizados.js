/**
 * REPORTES OPTIMIZADOS - Módulo completo de reportes y análisis
 * Sistema de visualización profesional y generación de reportes
 */

// ==================== VARIABLES GLOBALES ====================

let reporteActualPeriodo = 'hoy';
let reporteActualDatos = null;

// ==================== CAMBIO DE PERÍODO ====================

function cambiarPeriodo(periodo) {
    reporteActualPeriodo = periodo;

    // Actualizar botones
    document.querySelectorAll('.periodo-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelector(`[data-periodo="${periodo}"]`).classList.add('active');

    // Mostrar/ocultar rango personalizado
    if (periodo === 'custom') {
        document.getElementById('rangoCustomReportes').classList.remove('hidden');
    } else {
        document.getElementById('rangoCustomReportes').classList.add('hidden');
        actualizarReporte();
    }
}

// ==================== ACTUALIZAR REPORTE ====================

function actualizarReporte() {
    const periodo = reporteActualPeriodo;
    let fechaInicio, fechaFin;
    const hoy = new Date();
    hoy.setHours(0, 0, 0, 0);

    // Determinar rango de fechas
    if (periodo === 'hoy') {
        fechaInicio = new Date(hoy);
        fechaFin = new Date(hoy);
        fechaFin.setHours(23, 59, 59, 999);
    } else if (periodo === 'semana') {
        fechaInicio = new Date(hoy);
        fechaInicio.setDate(hoy.getDate() - hoy.getDay());
        fechaFin = new Date(hoy);
        fechaFin.setHours(23, 59, 59, 999);
    } else if (periodo === 'mes') {
        fechaInicio = new Date(hoy.getFullYear(), hoy.getMonth(), 1);
        fechaFin = new Date(hoy);
        fechaFin.setHours(23, 59, 59, 999);
    } else if (periodo === 'custom') {
        const desdeInput = document.getElementById('fechaDesdeReporte').value;
        const hastaInput = document.getElementById('fechaHastaReporte').value;

        if (!desdeInput || !hastaInput) return;

        fechaInicio = new Date(desdeInput);
        fechaFin = new Date(hastaInput);
        fechaFin.setHours(23, 59, 59, 999);
    }

    // Generar reporte
    const reporte = db.generarReportePeriodo(fechaInicio, fechaFin);
    reporteActualDatos = {
        periodo,
        fechaInicio,
        fechaFin,
        datos: reporte
    };

    // Renderizar según período
    if (periodo === 'hoy') {
        renderearReporteDiario(reporte, fechaInicio);
    } else if (periodo === 'semana') {
        renderearReporteSemanal(reporte, fechaInicio, fechaFin);
    } else if (periodo === 'mes') {
        renderearReporteMensual(reporte, fechaInicio, fechaFin);
    } else if (periodo === 'custom') {
        if (diasEntreFechas(fechaInicio, fechaFin) <= 1) {
            renderearReporteDiario(reporte, fechaInicio);
        } else if (diasEntreFechas(fechaInicio, fechaFin) <= 7) {
            renderearReporteSemanal(reporte, fechaInicio, fechaFin);
        } else {
            renderearReporteMensual(reporte, fechaInicio, fechaFin);
        }
    }
}

// ==================== UTILIDADES ====================

function diasEntreFechas(fecha1, fecha2) {
    const diferencia = Math.abs(fecha2 - fecha1);
    return Math.ceil(diferencia / (1000 * 60 * 60 * 24));
}

function obtenerNombreDia(fecha) {
    const dias = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
    return dias[fecha.getDay()];
}

function obtenerNombreDiaCompleto(fecha) {
    const dias = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
    return dias[fecha.getDay()];
}

// ==================== REPORTE DIARIO ====================

function renderearReporteDiario(reporte, fecha) {
    const contenedor = document.getElementById('reporteContenedor');
    contenedor.innerHTML = '';

    const fechaStr = fecha.toLocaleDateString('es-ES', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });

    // Calcular comparativa con día anterior
    const ventasAnterior = db.generarReportePeriodo(
        new Date(fecha.getTime() - 86400000),
        new Date(fecha.getTime() - 1)
    );
    const cambioVentas = ventasAnterior.totalVentas > 0
        ? ((reporte.totalVentas - ventasAnterior.totalVentas) / ventasAnterior.totalVentas) * 100
        : (reporte.totalVentas > 0 ? 100 : 0);

    const cambioGanancias = ventasAnterior.ganancias > 0
        ? ((reporte.ganancias - ventasAnterior.ganancias) / ventasAnterior.ganancias) * 100
        : (reporte.ganancias > 0 ? 100 : 0);

    // PREGUNTA 1: ¿Cuánto vendí hoy?
    const divPregunta1 = `
        <div class="reporte-seccion pregunta-directa">
            <div class="pregunta-titulo">💰 ¿Cuánto vendí hoy?</div>
            <div class="respuesta-grande">
                <span class="valor-principal">${formatearMoneda(reporte.totalVentas)}</span>
                <span class="comparativa ${cambioVentas >= 0 ? 'positiva' : 'negativa'}">
                    ${cambioVentas >= 0 ? '↑' : '↓'} ${Math.abs(cambioVentas).toFixed(1)}% vs. ayer
                </span>
            </div>
            <div class="detalles-fila">
                <div class="detalle-item">
                    <span class="detalle-label">Transacciones</span>
                    <span class="detalle-valor">${reporte.cantidadVentas}</span>
                </div>
                <div class="detalle-item">
                    <span class="detalle-label">Ticket Promedio</span>
                    <span class="detalle-valor">${formatearMoneda(reporte.totalVentas / (reporte.cantidadVentas || 1))}</span>
                </div>
                <div class="detalle-item">
                    <span class="detalle-label">Ayer vendí</span>
                    <span class="detalle-valor">${formatearMoneda(ventasAnterior.totalVentas)}</span>
                </div>
            </div>
        </div>
    `;

    contenedor.insertAdjacentHTML('beforeend', divPregunta1);

    // PREGUNTA 2: ¿Estoy ganando o solo moviendo dinero?
    const margen = reporte.totalVentas > 0 ? ((reporte.ganancias / reporte.totalVentas) * 100).toFixed(1) : 0;
    const estadoGanancia = reporte.ganancias > 0 ? 'positiva' : reporte.ganancias < 0 ? 'negativa' : 'neutral';
    const emojiEstado = reporte.ganancias > 0 ? '✅' : reporte.ganancias < 0 ? '⚠️' : '❓';

    const divPregunta2 = `
        <div class="reporte-seccion pregunta-directa">
            <div class="pregunta-titulo">💹 ¿Estoy ganando o solo moviendo dinero?</div>
            <div class="respuesta-grande respuesta-${estadoGanancia}">
                <span class="valor-principal">${formatearMoneda(reporte.ganancias)}</span>
                <span class="comparativa">
                    ${reporte.ganancias > 0 ? '🎉 Ganancia neta' : reporte.ganancias < 0 ? '📉 Pérdida' : '➖ Sin ganancias'}
                </span>
            </div>
            <div class="detalles-fila">
                <div class="detalle-item">
                    <span class="detalle-label">Margen de Ganancia</span>
                    <span class="detalle-valor ${margen >= 20 ? 'bueno' : margen >= 10 ? 'regular' : 'bajo'}">${margen}%</span>
                </div>
                <div class="detalle-item">
                    <span class="detalle-label">Ventas</span>
                    <span class="detalle-valor">${formatearMoneda(reporte.totalVentas)}</span>
                </div>
                <div class="detalle-item">
                    <span class="detalle-label">Ayer gané</span>
                    <span class="detalle-valor ${cambioGanancias >= 0 ? 'positiva' : 'negativa'}">
                        ${formatearMoneda(ventasAnterior.ganancias)} ${cambioGanancias >= 0 ? '↑' : '↓'}
                    </span>
                </div>
            </div>
        </div>
    `;

    contenedor.insertAdjacentHTML('beforeend', divPregunta2);

    // PREGUNTA 3: ¿Qué producto me genera más ingresos?
    const divPregunta3 = `
        <div class="reporte-seccion pregunta-directa">
            <div class="pregunta-titulo">🏆 ¿Qué producto me genera más ingresos?</div>
            ${renderearTopProductosOptimizado(reporte)}
        </div>
    `;

    contenedor.insertAdjacentHTML('beforeend', divPregunta3);

    // PREGUNTA 4 Y 5: Información de la semana (para contexto)
    const hoy = new Date(fecha);
    const inicioSemana = new Date(hoy);
    inicioSemana.setDate(hoy.getDate() - hoy.getDay());
    inicioSemana.setHours(0, 0, 0, 0);
    
    const inicioSemanaPasada = new Date(inicioSemana);
    inicioSemanaPasada.setDate(inicioSemanaPasada.getDate() - 7);
    
    const finSemanaPasada = new Date(inicioSemanaPasada);
    finSemanaPasada.setDate(finSemanaPasada.getDate() + 6);
    finSemanaPasada.setHours(23, 59, 59, 999);

    const reporteSemanaPasada = db.generarReportePeriodo(inicioSemanaPasada, finSemanaPasada);
    const reporteSemanaActual = db.generarReportePeriodo(
        inicioSemana,
        new Date(hoy.getTime() + 86400000)
    );

    const cambioSemanasVentas = reporteSemanaPasada.totalVentas > 0
        ? ((reporteSemanaActual.totalVentas - reporteSemanaPasada.totalVentas) / reporteSemanaPasada.totalVentas) * 100
        : (reporteSemanaActual.totalVentas > 0 ? 100 : 0);

    // PREGUNTA 4: ¿Qué día de la semana vendo más?
    const diasSemana = [];
    for (let i = 0; i < 7; i++) {
        const fechaDia = new Date(inicioSemana);
        fechaDia.setDate(fechaDia.getDate() + i);
        
        const reporteDia = db.generarReportePeriodo(
            new Date(fechaDia.setHours(0, 0, 0, 0)),
            new Date(fechaDia.setHours(23, 59, 59, 999))
        );

        diasSemana.push({
            fecha: new Date(fechaDia),
            nombre: obtenerNombreDia(fechaDia),
            nombreCompleto: obtenerNombreDiaCompleto(fechaDia),
            ventas: reporteDia.totalVentas,
            transacciones: reporteDia.cantidadVentas
        });
    }

    const diaMaxVentas = diasSemana.reduce((max, dia) => 
        dia.ventas > max.ventas ? dia : max
    );

    const diaMinVentas = diasSemana.reduce((min, dia) => 
        dia.ventas > 0 && dia.ventas < min.ventas ? dia : min
    );

    const divPregunta4 = `
        <div class="reporte-seccion pregunta-directa">
            <div class="pregunta-titulo">📅 ¿Qué día de la semana vendo más?</div>
            <div class="dia-destacado">
                <span class="dia-nombre">${diaMaxVentas.nombreCompleto}</span>
                <span class="dia-venta">${formatearMoneda(diaMaxVentas.ventas)}</span>
                <span class="dia-label">Mejor día de la semana</span>
            </div>
            <div class="dias-comparacion">
                ${diasSemana.map(dia => {
                    const esHoy = dia.fecha.toDateString() === hoy.toDateString();
                    const esMax = dia.ventas === diaMaxVentas.ventas && diaMaxVentas.ventas > 0;
                    const barraAncho = diaMaxVentas.ventas > 0 ? (dia.ventas / diaMaxVentas.ventas) * 100 : 0;
                    return `
                        <div class="dia-barra ${esMax ? 'destacada' : ''} ${esHoy ? 'hoy' : ''}">
                            <div class="dia-barra-label">${dia.nombre}</div>
                            <div class="dia-barra-contenedor">
                                <div class="dia-barra-relleno" style="width: ${barraAncho}%"></div>
                            </div>
                            <div class="dia-barra-valor">${formatearMoneda(dia.ventas)}</div>
                        </div>
                    `;
                }).join('')}
            </div>
        </div>
    `;

    contenedor.insertAdjacentHTML('beforeend', divPregunta4);

    // PREGUNTA 5: ¿Estoy mejor o peor que la semana pasada?
    const divPregunta5 = `
        <div class="reporte-seccion pregunta-directa">
            <div class="pregunta-titulo">📊 ¿Estoy mejor o peor que la semana pasada?</div>
            <div class="respuesta-semanas ${cambioSemanasVentas >= 0 ? 'negocio-crece' : 'negocio-cae'}">
                <div class="semana-stat">
                    <span class="semana-label">Esta Semana</span>
                    <span class="semana-valor">${formatearMoneda(reporteSemanaActual.totalVentas)}</span>
                </div>
                <div class="semana-cambio">
                    <span class="cambio-icono">${cambioSemanasVentas >= 0 ? '📈' : '📉'}</span>
                    <span class="cambio-texto">${cambioSemanasVentas >= 0 ? '+' : ''}${cambioSemanasVentas.toFixed(1)}%</span>
                </div>
                <div class="semana-stat">
                    <span class="semana-label">Semana Pasada</span>
                    <span class="semana-valor">${formatearMoneda(reporteSemanaPasada.totalVentas)}</span>
                </div>
            </div>
            <div class="detalles-fila">
                <div class="detalle-item">
                    <span class="detalle-label">Diferencia</span>
                    <span class="detalle-valor ${cambioSemanasVentas >= 0 ? 'positiva' : 'negativa'}">
                        ${formatearMoneda(reporteSemanaActual.totalVentas - reporteSemanaPasada.totalVentas)}
                    </span>
                </div>
            </div>
        </div>
    `;

    contenedor.insertAdjacentHTML('beforeend', divPregunta5);
}

// ==================== REPORTE SEMANAL ====================

function renderearReporteSemanal(reporte, fechaInicio, fechaFin) {
    const contenedor = document.getElementById('reporteContenedor');
    contenedor.innerHTML = '';

    const fechaInicioStr = fechaInicio.toLocaleDateString('es-ES');
    const fechaFinStr = fechaFin.toLocaleDateString('es-ES');

    // GENERAR DATOS POR DÍA
    const diasSemana = [];
    for (let i = 0; i <= diasEntreFechas(fechaInicio, fechaFin); i++) {
        const fechaDia = new Date(fechaInicio);
        fechaDia.setDate(fechaDia.getDate() + i);
        
        const reporteDia = db.generarReportePeriodo(
            new Date(fechaDia.setHours(0, 0, 0, 0)),
            new Date(fechaDia.setHours(23, 59, 59, 999))
        );

        diasSemana.push({
            fecha: new Date(fechaDia),
            nombre: obtenerNombreDia(fechaDia),
            nombreCompleto: obtenerNombreDiaCompleto(fechaDia),
            ventas: reporteDia.totalVentas,
            transacciones: reporteDia.cantidadVentas,
            ganancias: reporteDia.ganancias
        });
    }

    // Encontrar día con más ventas
    const diaMaxVentas = diasSemana.reduce((max, dia) => 
        dia.ventas > max.ventas ? dia : max
    );

    // KPIs PRINCIPALES
    const totalVentasSemana = diasSemana.reduce((sum, dia) => sum + dia.ventas, 0);
    const totalGananciasSemana = diasSemana.reduce((sum, dia) => sum + dia.ganancias, 0);
    const totalTransacciones = diasSemana.reduce((sum, dia) => sum + dia.transacciones, 0);

    const kpiHtml = `
        <div class="reporte-kpi-grid">
            <div class="reporte-kpi-card destacado">
                <div class="kpi-header">
                    <span class="kpi-icono">📊</span>
                </div>
                <span class="kpi-label">Total Ventas Semana</span>
                <span class="kpi-valor positivo">${formatearMoneda(totalVentasSemana)}</span>
                <span class="kpi-comparacion">Promedio diario: ${formatearMoneda(totalVentasSemana / diasSemana.length)}</span>
            </div>

            <div class="reporte-kpi-card">
                <div class="kpi-header">
                    <span class="kpi-icono">💹</span>
                </div>
                <span class="kpi-label">Ganancias Semana</span>
                <span class="kpi-valor positivo">${formatearMoneda(totalGananciasSemana)}</span>
                <span class="kpi-comparacion">Margen: ${totalVentasSemana > 0 ? ((totalGananciasSemana / totalVentasSemana) * 100).toFixed(1) : 0}%</span>
            </div>

            <div class="reporte-kpi-card">
                <div class="kpi-header">
                    <span class="kpi-icono">📈</span>
                </div>
                <span class="kpi-label">Mejor Día</span>
                <span class="kpi-valor neutro">${diaMaxVentas.nombreCompleto}</span>
                <span class="kpi-comparacion">${formatearMoneda(diaMaxVentas.ventas)}</span>
            </div>

            <div class="reporte-kpi-card">
                <div class="kpi-header">
                    <span class="kpi-icono">🔄</span>
                </div>
                <span class="kpi-label">Transacciones Totales</span>
                <span class="kpi-valor neutro">${totalTransacciones}</span>
                <span class="kpi-comparacion">Promedio: ${(totalTransacciones / diasSemana.length).toFixed(0)} por día</span>
            </div>
        </div>
    `;

    contenedor.insertAdjacentHTML('beforeend', kpiHtml);

    // GRID DE DÍAS
    const gridDiasHtml = `
        <div class="reporte-seccion">
            <div class="seccion-titulo">
                <span class="seccion-titulo-icono">📅</span>
                <span>Ventas por Día</span>
            </div>
            <div class="semana-grid">
                ${diasSemana.map(dia => `
                    <div class="dia-card ${dia.ventas === diaMaxVentas.ventas && diaMaxVentas.ventas > 0 ? 'destaca' : ''}">
                        <span class="dia-nombre">${dia.nombre}</span>
                        <span class="dia-venta">${formatearMoneda(dia.ventas)}</span>
                        <span class="dia-transacciones">${dia.transacciones} transacciones</span>
                    </div>
                `).join('')}
            </div>
        </div>
    `;

    contenedor.insertAdjacentHTML('beforeend', gridDiasHtml);

    // TABLA RESUMEN SEMANAL
    const tablaResumenHtml = `
        <div class="reporte-seccion">
            <div class="seccion-titulo">
                <span class="seccion-titulo-icono">📋</span>
                <span>Resumen Detallado por Día</span>
            </div>
            <table class="tabla-semanal">
                <thead>
                    <tr>
                        <th>Día</th>
                        <th>Ventas</th>
                        <th>Transacciones</th>
                        <th>Ganancias</th>
                        <th>Ticket Promedio</th>
                    </tr>
                </thead>
                <tbody>
                    ${diasSemana.map(dia => `
                        <tr>
                            <td>${dia.nombreCompleto}</td>
                            <td class="valor-positivo">${formatearMoneda(dia.ventas)}</td>
                            <td>${dia.transacciones}</td>
                            <td class="valor-positivo">${formatearMoneda(dia.ganancias)}</td>
                            <td>${formatearMoneda(dia.ventas / (dia.transacciones || 1))}</td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>
    `;

    contenedor.insertAdjacentHTML('beforeend', tablaResumenHtml);

    // TOP PRODUCTOS DE LA SEMANA
    const topProductosHtml = `
        <div class="reporte-seccion">
            <div class="seccion-titulo">
                <span class="seccion-titulo-icono">🏆</span>
                <span>Top 5 Productos Vendidos en la Semana</span>
            </div>
            ${renderearTopProductos(reporte)}
        </div>
    `;

    contenedor.insertAdjacentHTML('beforeend', topProductosHtml);
}

// ==================== REPORTE MENSUAL ====================

function renderearReporteMensual(reporte, fechaInicio, fechaFin) {
    // Por ahora, similarmente al semanal pero con óptica mensual
    renderearReporteSemanal(reporte, fechaInicio, fechaFin);
}

// ==================== RENDERIZADORES DE COMPONENTES ====================

function renderearTopProductos(reporte) {
    const topProductosArr = Object.entries(reporte.topProductos || {})
        .map(([prodId, data]) => {
            const producto = db.obtenerProductoById(prodId);
            return {
                ...data,
                nombre: producto ? producto.nombre : 'Producto desconocido'
            };
        })
        .sort((a, b) => b.cantidad - a.cantidad)
        .slice(0, 5);

    if (topProductosArr.length === 0) {
        return '<div class="empty-state-reportes"><p class="empty-state-text">Sin ventas en este período</p></div>';
    }

    const maxCantidad = topProductosArr[0].cantidad;

    return `
        <table class="top-productos-tabla">
            <thead>
                <tr>
                    <th></th>
                    <th>Producto</th>
                    <th>Cantidad</th>
                    <th>Ingresos</th>
                    <th>Visualización</th>
                </tr>
            </thead>
            <tbody>
                ${topProductosArr.map((prod, idx) => {
                    const ancho = (prod.cantidad / maxCantidad) * 100;
                    const nombre = db.sanitizar(prod.nombre);
                    return `
                        <tr>
                            <td><span class="producto-rank">${idx + 1}</span></td>
                            <td>${nombre}</td>
                            <td>${prod.cantidad} unidades</td>
                            <td>${formatearMoneda(prod.total)}</td>
                            <td>
                                <div class="producto-barra-container">
                                    <div class="producto-barra-relleno" style="width: ${ancho}%"></div>
                                </div>
                            </td>
                        </tr>
                    `;
                }).join('')}
            </tbody>
        </table>
    `;
}

function renderearTopProductosOptimizado(reporte) {
    const topProductosArr = Object.entries(reporte.topProductos || {})
        .map(([prodId, data]) => {
            const producto = db.obtenerProductoById(prodId);
            return {
                ...data,
                nombre: producto ? producto.nombre : 'Producto desconocido'
            };
        })
        .sort((a, b) => b.total - a.total)  // Ordenar por ingresos (total), no cantidad
        .slice(0, 3);

    if (topProductosArr.length === 0) {
        return '<div class="empty-state-reportes"><p class="empty-state-text">Sin ventas en este período</p></div>';
    }

    const maxIngreso = topProductosArr[0].total;

    return `
        <div class="top-tres-productos">
            ${topProductosArr.map((prod, idx) => {
                const ancho = (prod.total / maxIngreso) * 100;
                const nombre = db.sanitizar(prod.nombre);
                return `
                    <div class="producto-top-item">
                        <div class="producto-top-header">
                            <span class="producto-top-rank">
                                ${idx === 0 ? '🥇' : idx === 1 ? '🥈' : '🥉'} ${nombre}
                            </span>
                            <span class="producto-top-valor">${formatearMoneda(prod.total)}</span>
                        </div>
                        <div class="producto-top-detalles">
                            <span>${prod.cantidad} unidades vendidas</span>
                            <span>${((prod.total / Math.max(reporte.totalVentas, 1)) * 100).toFixed(1)}% del total</span>
                        </div>
                        <div class="producto-top-barra">
                            <div class="barra-relleno" style="width: ${ancho}%"></div>
                        </div>
                    </div>
                `;
            }).join('')}
        </div>
    `;
}

// ==================== EXPORTACIÓN EXCEL MES A MES ====================

function descargarReporteExcel() {
    var ventas = db.obtenerVentas();
    if (ventas.length === 0) {
        alert('No hay ventas para exportar');
        return;
    }

    var meses = {};
    ventas.forEach(function(v) {
        var d = new Date(v.fecha);
        var key = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0');
        if (!meses[key]) {
            meses[key] = { ventas: 0, ganancias: 0, transacciones: 0 };
        }
        meses[key].ventas += v.total || 0;
        meses[key].transacciones++;
        var prod = db.obtenerProductoById(v.productoId);
        if (prod) {
            meses[key].ganancias += (prod.precioVenta - prod.precioCompra) * (v.cantidad || 1);
        }
    });

    var nombresMes = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
                      'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];

    var html = '<table border="1" cellpadding="5" cellspacing="0" style="border-collapse:collapse;font-family:sans-serif">';
    html += '<tr style="background:#2c3e50;color:#fff;font-weight:bold">';
    html += '<th>Mes</th><th>Ventas</th><th>Ganancias</th><th>Transacciones</th><th>Ticket Promedio</th></tr>';

    var totalVentas = 0, totalGanancias = 0, totalTransacciones = 0;

    Object.keys(meses).sort().forEach(function(key) {
        var parts = key.split('-');
        var label = nombresMes[parseInt(parts[1]) - 1] + ' ' + parts[0];
        var m = meses[key];
        totalVentas += m.ventas;
        totalGanancias += m.ganancias;
        totalTransacciones += m.transacciones;
        html += '<tr>';
        html += '<td><b>' + label + '</b></td>';
        html += '<td style="text-align:right">CLP ' + Math.round(m.ventas).toLocaleString('es-CL') + '</td>';
        html += '<td style="text-align:right">CLP ' + Math.round(m.ganancias).toLocaleString('es-CL') + '</td>';
        html += '<td style="text-align:center">' + m.transacciones + '</td>';
        html += '<td style="text-align:right">CLP ' + Math.round(m.ventas / (m.transacciones || 1)).toLocaleString('es-CL') + '</td>';
        html += '</tr>';
    });

    html += '<tr style="background:#ecf0f1;font-weight:bold">';
    html += '<td><b>Total</b></td>';
    html += '<td style="text-align:right">CLP ' + Math.round(totalVentas).toLocaleString('es-CL') + '</td>';
    html += '<td style="text-align:right">CLP ' + Math.round(totalGanancias).toLocaleString('es-CL') + '</td>';
    html += '<td style="text-align:center">' + totalTransacciones + '</td>';
    html += '<td style="text-align:right">CLP ' + Math.round(totalVentas / (totalTransacciones || 1)).toLocaleString('es-CL') + '</td>';
    html += '</tr></table>';

    var blob = new Blob([html], { type: 'application/vnd.ms-excel;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = 'reporte_mensual_' + new Date().toISOString().slice(0, 10) + '.xls';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

    // Mostrar preview
    const previewDiv = document.getElementById('previewContenido');
    previewDiv.innerHTML = document.getElementById('reporteContenedor').innerHTML;
    
    document.getElementById('modalPreviewReporte').classList.remove('hidden');
}

function cerrarPreviewReporte() {
    document.getElementById('modalPreviewReporte').classList.add('hidden');
}

function confirmarDescargarReporte() {
    // Usar librería html2pdf o similar (simplemente print-to-pdf del navegador por ahora)
    const printWindow = window.open('', '', 'height=800,width=900');
    const contenidoReporte = document.getElementById('previewContenido').innerHTML;

    printWindow.document.write('<html><head><title>Reporte Selecta</title>');
    printWindow.document.write('<link rel="stylesheet" href="css/style.css">');
    printWindow.document.write('<link rel="stylesheet" href="css/reportes-optimizados.css">');
    printWindow.document.write('</head><body>');
    printWindow.document.write(contenidoReporte);
    printWindow.document.write('</body></html>');
    printWindow.document.close();

    // Esperar a que cargue y entonces abrir el diálogo de print
    printWindow.onload = () => {
        printWindow.print();
    };

    cerrarPreviewReporte();
}

function imprimirReporte() {
    if (!reporteActualDatos) {
        alert('⚠️ No hay datos de reporte para imprimir');
        return;
    }

    const printWindow = window.open('', '', 'height=800,width=900');
    const contenido = document.getElementById('reporteContenedor').innerHTML;

    printWindow.document.write('<html><head><title>Reporte Selecta</title>');
    printWindow.document.write('<link rel="stylesheet" href="css/style.css">');
    printWindow.document.write('<link rel="stylesheet" href="css/reportes-optimizados.css">');
    printWindow.document.write('<style>');
    printWindow.document.write('@media print { .periodo-selector, .reportes-acciones { display: none !important; } }');
    printWindow.document.write('</style>');
    printWindow.document.write('</head><body>');
    printWindow.document.write('<h1 style="text-align: center; margin-bottom: 30px;">📈 Reporte - Selecta</h1>');
    printWindow.document.write(contenido);
    printWindow.document.write('</body></html>');
    printWindow.document.close();

    printWindow.onload = () => {
        setTimeout(() => {
            printWindow.print();
        }, 250);
    };
}

// ==================== INICIALIZACIÓN ====================

document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('reportes')) {
        cambiarPeriodo('hoy');
        actualizarReporte();
    }
});
