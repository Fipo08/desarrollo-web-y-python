/**
 * DEMO DATA - Datos de ejemplo
 * Descomenta la función al final para cargar datos demo automáticamente
 */

function cargarDatosDemo() {
    // Verificar si ya hay datos
    const datosExistentes = localStorage.getItem('almacen_negocio_db');
    
    if (datosExistentes) {
        console.log('Ya existen datos. Para cargar demo, limpia localStorage primero.');
        return;
    }

    // Productos de ejemplo
    const productosDemo = [
        {
            id: '1',
            nombre: 'Leche entera 1L',
            codigo: 'LECH-001',
            precioCompra: 45,
            precioVenta: 55,
            stock: 25,
            stockMin: 5,
            fechaCreacion: new Date().toISOString()
        },
        {
            id: '2',
            nombre: 'Pan de molde',
            codigo: 'PAN-001',
            precioCompra: 35,
            precioVenta: 50,
            stock: 18,
            stockMin: 3,
            fechaCreacion: new Date().toISOString()
        },
        {
            id: '3',
            nombre: 'Aceite 1L',
            codigo: 'ACEI-001',
            precioCompra: 80,
            precioVenta: 120,
            stock: 12,
            stockMin: 2,
            fechaCreacion: new Date().toISOString()
        },
        {
            id: '4',
            nombre: 'Arroz 1kg',
            codigo: 'ARR-001',
            precioCompra: 60,
            precioVenta: 90,
            stock: 8,
            stockMin: 5,
            fechaCreacion: new Date().toISOString()
        },
        {
            id: '5',
            nombre: 'Fideos 500g',
            codigo: 'FID-001',
            precioCompra: 25,
            precioVenta: 35,
            stock: 30,
            stockMin: 10,
            fechaCreacion: new Date().toISOString()
        },
        {
            id: '6',
            nombre: 'Huevos (docena)',
            codigo: 'HUE-001',
            precioCompra: 55,
            precioVenta: 75,
            stock: 15,
            stockMin: 3,
            fechaCreacion: new Date().toISOString()
        },
        {
            id: '7',
            nombre: 'Queso fresco 250g',
            codigo: 'QUE-001',
            precioCompra: 120,
            precioVenta: 180,
            stock: 6,
            stockMin: 2,
            fechaCreacion: new Date().toISOString()
        },
        {
            id: '8',
            nombre: 'Yogur natural 1L',
            codigo: 'YOG-001',
            precioCompra: 50,
            precioVenta: 70,
            stock: 2,
            stockMin: 5,
            fechaCreacion: new Date().toISOString()
        },
        {
            id: '9',
            nombre: 'Azúcar 1kg',
            codigo: 'AZU-001',
            precioCompra: 50,
            precioVenta: 70,
            stock: 20,
            stockMin: 5,
            fechaCreacion: new Date().toISOString()
        },
        {
            id: '10',
            nombre: 'Sal 1kg',
            codigo: 'SAL-001',
            precioCompra: 15,
            precioVenta: 25,
            stock: 35,
            stockMin: 10,
            fechaCreacion: new Date().toISOString()
        },
        {
            id: '11',
            nombre: 'Atún en lata',
            codigo: 'ATU-001',
            precioCompra: 30,
            precioVenta: 45,
            stock: 25,
            stockMin: 5,
            fechaCreacion: new Date().toISOString()
        },
        {
            id: '12',
            nombre: 'Café 500g',
            codigo: 'CAF-001',
            precioCompra: 150,
            precioVenta: 220,
            stock: 8,
            stockMin: 2,
            fechaCreacion: new Date().toISOString()
        }
    ];

    // Clientes de ejemplo
    const clientesDemo = [
        {
            id: '101',
            nombre: 'Juan García',
            telefono: '123 456 7890',
            direccion: 'Calle Principal 123',
            deuda: 300,
            compras: 5,
            pagos: [
                {
                    fecha: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
                    monto: 200,
                    saldoRestante: 300
                }
            ],
            fechaCreacion: new Date().toISOString()
        },
        {
            id: '102',
            nombre: 'María López',
            telefono: '098 765 4321',
            direccion: 'Av. Secundaria 456',
            deuda: 0,
            compras: 12,
            pagos: [],
            fechaCreacion: new Date().toISOString()
        },
        {
            id: '103',
            nombre: 'Carlos Rodríguez',
            telefono: '555 123 4567',
            direccion: 'Calle 3 de Mayo 789',
            deuda: 150,
            compras: 3,
            pagos: [
                {
                    fecha: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
                    monto: 100,
                    saldoRestante: 150
                }
            ],
            fechaCreacion: new Date().toISOString()
        }
    ];

    // Ventas de ejemplo (últimos 2 días)
    const ventasDemo = [];
    
    const hoy = new Date();
    const ayer = new Date(Date.now() - 24 * 60 * 60 * 1000);

    const ventasHoy = [
        { productoId: '1', cantidad: 2, metodo: 'efectivo' },
        { productoId: '3', cantidad: 1, metodo: 'debito' },
        { productoId: '5', cantidad: 3, metodo: 'efectivo' },
        { productoId: '6', cantidad: 1, metodo: 'efectivo' },
        { productoId: '11', cantidad: 2, metodo: 'fiado', clienteId: '101' },
        { productoId: '2', cantidad: 4, metodo: 'efectivo' }
    ];

    const ventasAyer = [
        { productoId: '2', cantidad: 3, metodo: 'efectivo' },
        { productoId: '4', cantidad: 2, metodo: 'debito' },
        { productoId: '7', cantidad: 1, metodo: 'credito' },
        { productoId: '9', cantidad: 1, metodo: 'efectivo' },
        { productoId: '12', cantidad: 1, metodo: 'efectivo' }
    ];

    // Generar ventas de hoy
    ventasHoy.forEach((v, idx) => {
        const producto = productosDemo.find(p => p.id === v.productoId);
        const fechaVenta = new Date(hoy);
        fechaVenta.setHours(9 + idx, Math.floor(Math.random() * 60), 0, 0);
        
        ventasDemo.push({
            id: 'venta_' + Date.now() + idx,
            fecha: fechaVenta.toISOString(),
            productoId: v.productoId,
            productoNombre: producto.nombre,
            cantidad: v.cantidad,
            precioUnitario: producto.precioVenta,
            total: producto.precioVenta * v.cantidad,
            metodo: v.metodo,
            clienteId: v.clienteId || null,
            clienteNombre: v.clienteId ? clientesDemo.find(c => c.id === v.clienteId).nombre : null
        });
    });

    // Generar ventas de ayer
    ventasAyer.forEach((v, idx) => {
        const producto = productosDemo.find(p => p.id === v.productoId);
        const fechaVenta = new Date(ayer);
        fechaVenta.setHours(10 + idx, Math.floor(Math.random() * 60), 0, 0);
        
        ventasDemo.push({
            id: 'venta_ayer_' + idx,
            fecha: fechaVenta.toISOString(),
            productoId: v.productoId,
            productoNombre: producto.nombre,
            cantidad: v.cantidad,
            precioUnitario: producto.precioVenta,
            total: producto.precioVenta * v.cantidad,
            metodo: v.metodo,
            clienteId: null,
            clienteNombre: null
        });
    });

    // Cierre de caja de ayer
    const cierreAyer = {
        fecha: new Date(ayer.getTime() + 20 * 60 * 60 * 1000).toISOString(),
        saldoFinal: 2340.50,
        ventasDelDia: ventasAyer.length,
        movimientos: [
            {
                tipo: 'ingreso',
                monto: 500,
                concepto: 'Monto inicial',
                fecha: new Date(ayer).toISOString()
            },
            {
                tipo: 'egreso',
                monto: 100,
                concepto: 'Compra de bolsas',
                fecha: new Date(ayer.getTime() + 2 * 60 * 60 * 1000).toISOString()
            }
        ]
    };

    // Crear estructura completa
    const datosCompletos = {
        productos: productosDemo,
        ventas: ventasDemo,
        clientes: clientesDemo,
        caja: {
            abierta: false,
            saldoActual: 0,
            horaApertura: null,
            movimientos: [],
            cierres: [cierreAyer]
        },
        configuracion: {
            nombreNegocio: 'Selecta',
            moneda: '$'
        }
    };

    // Guardar en localStorage
    localStorage.setItem('almacen_negocio_db', JSON.stringify(datosCompletos));
    console.log('✅ Datos demo cargados correctamente');
    console.log('Productos:', productosDemo.length);
    console.log('Clientes:', clientesDemo.length);
    console.log('Ventas:', ventasDemo.length);
    
    // Recargar página para ver cambios
    alert('Datos de demo cargados. La página se recargará ahora.');
    location.reload();
}

function limpiarBaseDatos() {
    if (confirm('⚠️ ¿Estás seguro que quieres eliminar TODOS los datos? Esta acción NO se puede deshacer.')) {
        if (confirm('🚨 CONFIRMACIÓN FINAL: Eliminaré todos los datos. ¿Proceder?')) {
            localStorage.removeItem('almacen_negocio_db');
            console.log('Base de datos limpiada');
            location.reload();
        }
    }
}

function exportarBackup() {
    const datos = localStorage.getItem('almacen_negocio_db');
    const blob = new Blob([datos], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `backup-almacen-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
}

function importarBackup(file) {
    const reader = new FileReader();
    reader.onload = (e) => {
        try {
            const datos = JSON.parse(e.target.result);
            localStorage.setItem('almacen_negocio_db', JSON.stringify(datos));
            alert('✅ Backup restaurado correctamente');
            location.reload();
        } catch (error) {
            alert('❌ Error al restaurar backup. Verifica que el archivo sea válido.');
            console.error(error);
        }
    };
    reader.readAsText(file);
}

// ==================== INSTRUCCIONES DE USO ====================
/*
Para cargar datos de ejemplo:
1. Abre la consola del navegador (F12)
2. Copia y pega: cargarDatosDemo()
3. Presiona Enter

Para limpiar la base de datos:
1. En consola: limpiarBaseDatos()

Para exportar respaldo:
1. En consola: exportarBackup()

Para importar respaldo:
1. En consola: importarBackup(archivoJSON)
*/
