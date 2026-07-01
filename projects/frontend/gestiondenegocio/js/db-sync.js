/**
 * DB_SYNC.JS - Sincronización con MySQL
 * Reemplaza las llamadas de localStorage con peticiones a la API
 */

class DatabaseSync {
    constructor(apiUrl = 'http://localhost:3001/api') {
        this.apiUrl = apiUrl;
    }

    // ==================== PRODUCTOS ====================

    async obtenerProductos() {
        try {
            const response = await fetch(`${this.apiUrl}/productos`);
            return await response.json();
        } catch (error) {
            console.error('Error obteniendo productos:', error);
            return [];
        }
    }

    async buscarProductos(texto) {
        try {
            const response = await fetch(`${this.apiUrl}/productos/buscar/${texto}`);
            return await response.json();
        } catch (error) {
            console.error('Error buscando productos:', error);
            return [];
        }
    }

    async crearProducto(producto) {
        try {
            const response = await fetch(`${this.apiUrl}/productos`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(producto)
            });
            return await response.json();
        } catch (error) {
            console.error('Error creando producto:', error);
            return { error: true };
        }
    }

    async actualizarProducto(id, producto) {
        try {
            const response = await fetch(`${this.apiUrl}/productos/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(producto)
            });
            return await response.json();
        } catch (error) {
            console.error('Error actualizando producto:', error);
            return { error: true };
        }
    }

    async eliminarProducto(id) {
        try {
            const response = await fetch(`${this.apiUrl}/productos/${id}`, {
                method: 'DELETE'
            });
            return await response.json();
        } catch (error) {
            console.error('Error eliminando producto:', error);
            return { error: true };
        }
    }

    // ==================== CLIENTES ====================

    async obtenerClientes() {
        try {
            const response = await fetch(`${this.apiUrl}/clientes`);
            return await response.json();
        } catch (error) {
            console.error('Error obteniendo clientes:', error);
            return [];
        }
    }

    async buscarClientes(texto) {
        try {
            const response = await fetch(`${this.apiUrl}/clientes/buscar/${texto}`);
            return await response.json();
        } catch (error) {
            console.error('Error buscando clientes:', error);
            return [];
        }
    }

    async crearCliente(cliente) {
        try {
            const response = await fetch(`${this.apiUrl}/clientes`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(cliente)
            });
            return await response.json();
        } catch (error) {
            console.error('Error creando cliente:', error);
            return { error: true };
        }
    }

    async actualizarCliente(id, cliente) {
        try {
            const response = await fetch(`${this.apiUrl}/clientes/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(cliente)
            });
            return await response.json();
        } catch (error) {
            console.error('Error actualizando cliente:', error);
            return { error: true };
        }
    }

    async pagarDeuda(clienteId, monto) {
        try {
            const response = await fetch(`${this.apiUrl}/clientes/${clienteId}/pagar`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ monto })
            });
            return await response.json();
        } catch (error) {
            console.error('Error procesando pago:', error);
            return { error: true };
        }
    }

    // ==================== VENTAS ====================

    async registrarVenta(venta) {
        try {
            const response = await fetch(`${this.apiUrl}/ventas`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(venta)
            });
            return await response.json();
        } catch (error) {
            console.error('Error registrando venta:', error);
            return { error: true };
        }
    }

    async obtenerVentasRecientes(limite = 5) {
        try {
            const response = await fetch(`${this.apiUrl}/ventas`);
            const ventas = await response.json();
            return ventas.slice(0, limite);
        } catch (error) {
            console.error('Error obteniendo ventas:', error);
            return [];
        }
    }

    async obtenerVentasPorRango(fechaInicio, fechaFin) {
        try {
            const response = await fetch(`${this.apiUrl}/ventas/fecha/${fechaInicio}/${fechaFin}`);
            return await response.json();
        } catch (error) {
            console.error('Error obteniendo ventas:', error);
            return [];
        }
    }

    // ==================== CAJA ====================

    async obtenerEstadoCaja() {
        try {
            const response = await fetch(`${this.apiUrl}/caja/estado`);
            return await response.json();
        } catch (error) {
            console.error('Error obteniendo caja:', error);
            return { abierta: false, saldoActual: 0, movimientos: [] };
        }
    }

    async abrirCaja(usuarioId, saldoInicial = 0) {
        try {
            const response = await fetch(`${this.apiUrl}/caja/abrir`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ usuarioId, saldoInicial })
            });
            return await response.json();
        } catch (error) {
            console.error('Error abriendo caja:', error);
            return { error: true };
        }
    }

    async cerrarCaja(cajaId) {
        try {
            const response = await fetch(`${this.apiUrl}/caja/cerrar`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ cajaId })
            });
            return await response.json();
        } catch (error) {
            console.error('Error cerrando caja:', error);
            return { error: true };
        }
    }

    async registrarMovimientoCaja(cajaId, tipo, monto, concepto, usuarioId) {
        try {
            const response = await fetch(`${this.apiUrl}/caja/movimiento`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ cajaId, tipo, monto, concepto, usuarioId })
            });
            return await response.json();
        } catch (error) {
            console.error('Error registrando movimiento:', error);
            return { error: true };
        }
    }

    // ==================== REPORTES ====================

    async obtenerResumen(fechaInicio, fechaFin) {
        try {
            const response = await fetch(`${this.apiUrl}/reportes/resumen/${fechaInicio}/${fechaFin}`);
            return await response.json();
        } catch (error) {
            console.error('Error obteniendo resumen:', error);
            return {};
        }
    }

    async obtenerTopProductos(fechaInicio, fechaFin) {
        try {
            const response = await fetch(`${this.apiUrl}/reportes/top-productos/${fechaInicio}/${fechaFin}`);
            return await response.json();
        } catch (error) {
            console.error('Error obteniendo top productos:', error);
            return [];
        }
    }

    async obtenerVentasPorMetodo(fechaInicio, fechaFin) {
        try {
            const response = await fetch(`${this.apiUrl}/reportes/por-metodo/${fechaInicio}/${fechaFin}`);
            return await response.json();
        } catch (error) {
            console.error('Error obteniendo ventas por método:', error);
            return [];
        }
    }

    async obtenerClientesConDeuda() {
        try {
            const response = await fetch(`${this.apiUrl}/reportes/clientes-deuda`);
            return await response.json();
        } catch (error) {
            console.error('Error obteniendo clientes con deuda:', error);
            return [];
        }
    }
}

// Crear instancia global
const dbSync = new DatabaseSync();
