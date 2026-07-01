class NegocioDB {
    constructor() {
        this.DB_NAME = 'almacen_negocio_db';
        this.cache = null;
        this.inicializarDB();
    }

    inicializarDB() {
        const datosGuardados = localStorage.getItem(this.DB_NAME);

        if (datosGuardados) {
            this.cache = JSON.parse(datosGuardados);
        } else {
            try {
                var req = new XMLHttpRequest();
                req.open('GET', 'http://127.0.0.1:5893/api/datos', false);
                req.send();
                if (req.status === 200 && req.responseText && req.responseText !== 'null') {
                    const datosArchivo = JSON.parse(req.responseText);
                    localStorage.setItem(this.DB_NAME, JSON.stringify(datosArchivo));
                    this.cache = datosArchivo;
                }
            } catch (e) {}

            if (!this.cache) {
                const datosIniciales = {
                    productos: [],
                    ventas: [],
                    clientes: [],
                    caja: {
                        abierta: false,
                        saldoActual: 0,
                        horaApertura: null,
                        movimientos: [],
                        cierres: []
                    },
                    configuracion: {
                        nombreNegocio: 'Selecta',
                        moneda: 'CLP'
                    }
                };
                localStorage.setItem(this.DB_NAME, JSON.stringify(datosIniciales));
                this.cache = datosIniciales;
            }
        }
    }

    obtenerDatos() {
        if (!this.cache) {
            this.cache = JSON.parse(localStorage.getItem(this.DB_NAME));
        }
        return this.cache;
    }

    guardarDatos(datos) {
        this.cache = datos;
        localStorage.setItem(this.DB_NAME, JSON.stringify(datos));
        try {
            fetch('http://127.0.0.1:5893/api/datos', {
                method: 'POST',
                body: JSON.stringify(datos),
                headers: { 'Content-Type': 'application/json' }
            });
        } catch (e) {}
    }

    generarId(prefix) {
        return (prefix || '') + Date.now().toString(36) + '_' + Math.random().toString(36).substr(2, 6);
    }

    sanitizar(texto) {
        if (typeof texto !== 'string') return texto;
        const div = document.createElement('div');
        div.textContent = texto;
        return div.innerHTML;
    }

    // ==================== PRODUCTOS ====================

    obtenerProductos() {
        return this.obtenerDatos().productos;
    }

    agregarProducto(producto) {
        const datos = this.obtenerDatos();
        producto.id = this.generarId('prod_');
        producto.fechaCreacion = new Date().toISOString();
        datos.productos.push(producto);
        this.guardarDatos(datos);
        return producto;
    }

    obtenerProductoById(id) {
        const datos = this.obtenerDatos();
        return datos.productos.find(p => p.id === id);
    }

    obtenerProductoByCodigo(codigo) {
        const datos = this.obtenerDatos();
        return datos.productos.find(p => p.codigo === codigo);
    }

    actualizarProducto(id, updatedData) {
        const datos = this.obtenerDatos();
        const index = datos.productos.findIndex(p => p.id === id);
        if (index !== -1) {
            datos.productos[index] = { ...datos.productos[index], ...updatedData };
            this.guardarDatos(datos);
            return true;
        }
        return false;
    }

    eliminarProducto(id) {
        const datos = this.obtenerDatos();
        datos.productos = datos.productos.filter(p => p.id !== id);
        this.guardarDatos(datos);
    }

    buscarProductos(texto) {
        const datos = this.obtenerDatos();
        const textoBusqueda = texto.toLowerCase();
        return datos.productos.filter(p =>
            p.nombre.toLowerCase().includes(textoBusqueda) ||
            (p.codigo && p.codigo.toLowerCase().includes(textoBusqueda))
        );
    }

    // ==================== VENTAS ====================

    obtenerVentas() {
        return this.obtenerDatos().ventas;
    }

    registrarVenta(venta) {
        const datos = this.obtenerDatos();
        venta.id = this.generarId('venta_');
        venta.fecha = new Date().toISOString();
        datos.ventas.push(venta);

        const producto = datos.productos.find(p => p.id === venta.productoId);
        if (producto) {
            producto.stock -= venta.cantidad;
        }

        if (venta.metodo === 'fiado' && venta.clienteId) {
            const cliente = datos.clientes.find(c => c.id === venta.clienteId);
            if (cliente) {
                cliente.deuda = (cliente.deuda || 0) + venta.total;
                cliente.compras = (cliente.compras || 0) + 1;
                cliente.ultimaCompra = new Date().toISOString();
            }
        }

        this.guardarDatos(datos);
        return venta;
    }

    obtenerVentasByFecha(fecha) {
        const datos = this.obtenerDatos();
        const fechaStr = new Date(fecha).toDateString();
        return datos.ventas.filter(v => {
            const ventaFecha = new Date(v.fecha).toDateString();
            return ventaFecha === fechaStr;
        });
    }

    obtenerVentasEnRango(fechaInicio, fechaFin) {
        const datos = this.obtenerDatos();
        const inicio = new Date(fechaInicio).getTime();
        const fin = new Date(fechaFin).getTime();
        return datos.ventas.filter(v => {
            const ventaTime = new Date(v.fecha).getTime();
            return ventaTime >= inicio && ventaTime <= fin;
        });
    }

    obtenerVentasRecientes(cantidad = 5) {
        const ventas = this.obtenerVentas();
        return ventas.slice(-cantidad).reverse();
    }

    calcularTotalVentas(ventas) {
        return ventas.reduce((total, v) => total + v.total, 0);
    }

    calcularGanancias(ventas) {
        return ventas.reduce((ganancia, v) => {
            const producto = this.obtenerProductoById(v.productoId);
            if (producto) {
                const gananciaUnitaria = (producto.precioVenta - producto.precioCompra) * v.cantidad;
                return ganancia + gananciaUnitaria;
            }
            return ganancia;
        }, 0);
    }

    // ==================== CLIENTES FIADOS ====================

    obtenerClientes() {
        return this.obtenerDatos().clientes;
    }

    agregarCliente(cliente) {
        const datos = this.obtenerDatos();
        cliente.id = this.generarId('cli_');
        cliente.fechaCreacion = new Date().toISOString();
        cliente.deuda = 0;
        cliente.compras = 0;
        cliente.pagos = [];
        datos.clientes.push(cliente);
        this.guardarDatos(datos);
        return cliente;
    }

    obtenerClienteById(id) {
        const datos = this.obtenerDatos();
        return datos.clientes.find(c => c.id === id);
    }

    buscarClientes(texto) {
        const datos = this.obtenerDatos();
        const textoBusqueda = texto.toLowerCase();
        return datos.clientes.filter(c =>
            c.nombre.toLowerCase().includes(textoBusqueda) ||
            (c.telefono && c.telefono.includes(textoBusqueda))
        );
    }

    registrarPagoCliente(clienteId, monto) {
        const datos = this.obtenerDatos();
        const cliente = datos.clientes.find(c => c.id === clienteId);
        if (cliente) {
            cliente.deuda = Math.max(0, cliente.deuda - monto);
            cliente.pagos = cliente.pagos || [];
            cliente.pagos.push({
                fecha: new Date().toISOString(),
                monto: monto,
                saldoRestante: cliente.deuda
            });
            this.guardarDatos(datos);
            return true;
        }
        return false;
    }

    obtenerTotalDeudas() {
        const clientes = this.obtenerClientes();
        return clientes.reduce((total, c) => total + (c.deuda || 0), 0);
    }

    // ==================== CAJA ====================

    obtenerEstadoCaja() {
        return this.obtenerDatos().caja;
    }

    abrirCaja(montoInicial = 0) {
        const datos = this.obtenerDatos();
        datos.caja.abierta = true;
        datos.caja.saldoActual = montoInicial;
        datos.caja.horaApertura = new Date().toISOString();
        datos.caja.movimientos = [];
        this.guardarDatos(datos);
        return true;
    }

    cerrarCaja() {
        const datos = this.obtenerDatos();
        if (datos.caja.abierta) {
            const cierre = {
                fecha: new Date().toISOString(),
                saldoFinal: datos.caja.saldoActual,
                movimientos: [...datos.caja.movimientos],
                ventasDelDia: this.obtenerVentasByFecha(new Date()).length
            };
            datos.caja.cierres.push(cierre);
            datos.caja.abierta = false;
            datos.caja.saldoActual = 0;
            datos.caja.horaApertura = null;
            datos.caja.movimientos = [];
            this.guardarDatos(datos);
            return cierre;
        }
        return null;
    }

    registrarMovimientoCaja(tipo, monto, concepto) {
        const datos = this.obtenerDatos();
        if (datos.caja.abierta) {
            const movimiento = {
                tipo: tipo,
                monto: monto,
                concepto: concepto,
                fecha: new Date().toISOString()
            };
            datos.caja.movimientos.push(movimiento);

            if (tipo === 'ingreso') {
                datos.caja.saldoActual += monto;
            } else {
                datos.caja.saldoActual -= monto;
            }

            this.guardarDatos(datos);
            return movimiento;
        }
        return null;
    }

    actualizarSaldoCaja() {
        const datos = this.obtenerDatos();

        if (datos.caja.abierta) {
            let saldo = 0;

            datos.caja.movimientos.forEach(m => {
                if (m.tipo === 'ingreso') {
                    saldo += m.monto;
                } else {
                    saldo -= m.monto;
                }
            });

            const ventasHoy = this.obtenerVentasByFecha(new Date());
            ventasHoy.forEach(v => {
                if (v.metodo === 'efectivo' || v.metodo === 'debito' || v.metodo === 'credito') {
                    saldo += v.total;
                }
            });

            datos.caja.saldoActual = saldo;
            this.guardarDatos(datos);
        }
        return datos.caja.saldoActual;
    }

    obtenerHistoricoCierres() {
        return this.obtenerDatos().caja.cierres || [];
    }

    // ==================== REPORTES ====================

    generarReporteDiario(fecha = new Date()) {
        const ventas = this.obtenerVentasByFecha(fecha);
        const totalVentas = this.calcularTotalVentas(ventas);
        const ganancias = this.calcularGanancias(ventas);

        const detalleMetodos = {
            efectivo: 0,
            debito: 0,
            credito: 0,
            fiado: 0
        };

        ventas.forEach(v => {
            detalleMetodos[v.metodo] = (detalleMetodos[v.metodo] || 0) + v.total;
        });

        return {
            fecha: fecha.toISOString().split('T')[0],
            totalVentas: totalVentas,
            ganancias: ganancias,
            cantidadVentas: ventas.length,
            detalleMetodos: detalleMetodos,
            ventasDetalle: ventas
        };
    }

    generarReportePeriodo(fechaInicio, fechaFin) {
        const ventas = this.obtenerVentasEnRango(fechaInicio, fechaFin);
        const totalVentas = this.calcularTotalVentas(ventas);
        const ganancias = this.calcularGanancias(ventas);

        const detalleMetodos = {
            efectivo: 0,
            debito: 0,
            credito: 0,
            fiado: 0
        };

        const topProductos = {};

        ventas.forEach(v => {
            detalleMetodos[v.metodo] = (detalleMetodos[v.metodo] || 0) + v.total;

            if (!topProductos[v.productoId]) {
                topProductos[v.productoId] = { cantidad: 0, total: 0 };
            }
            topProductos[v.productoId].cantidad += v.cantidad;
            topProductos[v.productoId].total += v.total;
        });

        return {
            fechaInicio: fechaInicio.toISOString().split('T')[0],
            fechaFin: fechaFin.toISOString().split('T')[0],
            totalVentas: totalVentas,
            ganancias: ganancias,
            cantidadVentas: ventas.length,
            detalleMetodos: detalleMetodos,
            topProductos: topProductos,
            totalDeudas: this.obtenerTotalDeudas(),
            ventasDetalle: ventas
        };
    }

    // ==================== INVENTARIO ====================

    obtenerProductosBajoStock() {
        const productos = this.obtenerProductos();
        return productos.filter(p => p.stock <= p.stockMin);
    }

    obtenerProductosAgotados() {
        const productos = this.obtenerProductos();
        return productos.filter(p => p.stock === 0);
    }

    descontarStock(productoId, cantidad) {
        return this.actualizarProducto(productoId, {
            stock: this.obtenerProductoById(productoId).stock - cantidad
        });
    }

    agregarStock(productoId, cantidad) {
        const producto = this.obtenerProductoById(productoId);
        if (producto) {
            return this.actualizarProducto(productoId, {
                stock: producto.stock + cantidad
            });
        }
        return false;
    }
}

const db = new NegocioDB();
