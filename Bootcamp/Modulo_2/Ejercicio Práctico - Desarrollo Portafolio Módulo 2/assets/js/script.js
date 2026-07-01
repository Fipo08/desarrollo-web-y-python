// Cargar productos desde JSON
async function cargarProductos() {
  try {
    const response = await fetch('./data/productos.json');
    productos = await response.json();
    renderizarProductos();
  } catch (error) {
    console.error('Error al cargar productos:', error);
  }
}

// Cargar carrito desde localStorage
function cargarCarrito() {
  const carritoGuardado = localStorage.getItem('carrito');
  carrito = carritoGuardado ? JSON.parse(carritoGuardado) : [];
  actualizarContadorCarrito();
}

// Guardar carrito en localStorage
function guardarCarrito() {
  localStorage.setItem('carrito', JSON.stringify(carrito));
  actualizarContadorCarrito();
}

// Renderizar productos en el home
function renderizarProductos() {
  const container = document.getElementById('productos-container');
  if (!container) return;

  container.innerHTML = '';

  productos.forEach((producto) => {
    const card = document.createElement('div');
    card.className = 'col-md-4 col-sm-6 col-12 mb-4';
    card.innerHTML = `
      <div class="card product-card h-100">
        <img src="${producto.imagen}" alt="${producto.nombre}" class="product-card-img">
        <div class="card-body d-flex flex-column">
          <h5 class="product-name">${producto.nombre}</h5>
          <p class="card-text flex-grow-1">${producto.descripcion.substring(0, 100)}...</p>
          <div class="product-price">CLP ${producto.precio.toLocaleString('es-CL')}</div>
          <div class="d-flex gap-2">
            <button class="btn btn-custom flex-grow-1" onclick="window.location.href='detalle.html?id=${producto.id}'">
              Ver Más
            </button>
            <button class="btn btn-custom flex-grow-1" onclick="agregarAlCarrito(${producto.id})">
              Agregar
            </button>
          </div>
        </div>
      </div>
    `;
    container.appendChild(card);
  });
}

// Agregar producto al carrito
function agregarAlCarrito(id) {
  const producto = productos.find((p) => p.id === id);
  
  if (producto) {
    const productoEnCarrito = carrito.find((p) => p.id === id);

    if (productoEnCarrito) {
      productoEnCarrito.cantidad++;
    } else {
      carrito.push({
        id: producto.id,
        nombre: producto.nombre,
        precio: producto.precio,
        imagen: producto.imagen,
        cantidad: 1,
      });
    }

    guardarCarrito();
    mostrarNotificacion(`${producto.nombre} agregado al carrito!`);
  }
}

// Mostrar notificación temporal
function mostrarNotificacion(mensaje) {
  const notificacion = document.createElement('div');
  notificacion.className = 'alert alert-success position-fixed bottom-0 end-0 m-3';
  notificacion.textContent = mensaje;
  notificacion.style.zIndex = '9999';
  notificacion.style.minWidth = '300px';

  document.body.appendChild(notificacion);

  setTimeout(() => {
    notificacion.remove();
  }, 3000);
}

// Actualizar contador del carrito en el navbar
function actualizarContadorCarrito() {
  const contadorElement = document.getElementById('cart-count');
  if (contadorElement) {
    const total = carrito.reduce((sum, item) => sum + item.cantidad, 0);
    contadorElement.textContent = total;
    contadorElement.style.display = total > 0 ? 'inline-block' : 'none';
  }
}

// Renderiza el contenido del sidebar permanente
function renderizarSidebar() {
  const container = document.getElementById('sidebar-cart-items');
  const summary = document.getElementById('sidebar-cart-summary');
  const sidebar = document.getElementById('sidebar-cart');
  if (!container || !summary || !sidebar) return;

  if (carrito.length === 0) {
    container.innerHTML = '<p style="text-align: center; color: #888; padding: 20px 0;">Carrito vacío</p>';
    summary.innerHTML = '';
    // Ocultar sidebar automáticamente cuando está vacío
    sidebar.classList.add('hidden');
    document.body.classList.remove('sidebar-visible');
    return;
  }

  // Si hay items, mostrar el sidebar (si no estaba manualmente ocultado)
  const sidebarVisible = localStorage.getItem('sidebarVisible');
  if (sidebarVisible !== 'false') {
    sidebar.classList.remove('hidden');
    document.body.classList.add('sidebar-visible');
  }

  let html = '';
  let total = 0;
  carrito.forEach((item) => {
    const subtotal = item.precio * item.cantidad;
    total += subtotal;
    html += `
      <div class="sidebar-item-box">
        <div class="sidebar-item-name">${item.nombre}</div>
        <div class="sidebar-item-controls">
          <button class="btn-qty" onclick="actualizarCantidad(${item.id}, ${item.cantidad - 1})">−</button>
          <span class="qty-display">${item.cantidad}</span>
          <button class="btn-qty" onclick="actualizarCantidad(${item.id}, ${item.cantidad + 1})">+</button>
          <button class="btn-remove-item" onclick="eliminarDelCarrito(${item.id})">✕</button>
        </div>
        <div class="sidebar-item-price">CLP ${subtotal.toLocaleString('es-CL')}</div>
      </div>
    `;
  });

  container.innerHTML = html;

  const ivaAmount = Math.round(total * 0.19);
  const totalWithIva = Math.round(total * 1.19);
  summary.innerHTML = `
    <div class="sidebar-summary">
      <div class="sidebar-summary-row">
        <span>Subtotal:</span>
        <span>CLP ${total.toLocaleString('es-CL')}</span>
      </div>
      <div class="sidebar-summary-row">
        <span>IVA 19%:</span>
        <span>CLP ${ivaAmount.toLocaleString('es-CL')}</span>
      </div>
      <div class="sidebar-summary-total">
        <strong>Total: CLP ${totalWithIva.toLocaleString('es-CL')}</strong>
      </div>
      <button class="btn-sidebar-action" onclick="procederPago()">Pagar</button>
      <button class="btn-sidebar-clear" onclick="vaciarCarrito()">Vaciar</button>
    </div>
  `;
}

// Función para vaciar el carrito
function vaciarCarrito() {
  if (confirm('¿Deseas vaciar todo el carrito?')) {
    carrito = [];
    guardarCarrito();
    renderizarCarrito();
    mostrarNotificación('Carrito vaciado');    actualizarContadorCarrito();  }
}

// Renderizar carrito completo para la página de carrito
function renderizarCarrito() {
  const container = document.getElementById('cart-content');
  if (!container) return;

  if (carrito.length === 0) {
    container.innerHTML = `
      <div class="empty-cart">
        <h2>💻 Tu carrito está vacío</h2>
        <p>¡Explora nuestros servicios informáticos profesionales!</p>
        <a href="#" onclick="mostrarHome(event)" class="btn btn-primary-custom btn-lg">
          Volver al Home
        </a>
      </div>
    `;
    return;
  }

  let html = '';
  let total = 0;

  carrito.forEach((item) => {
    const subtotal = item.precio * item.cantidad;
    total += subtotal;

    html += `
      <div class="cart-item">
        <img src="${item.imagen}" alt="${item.nombre}" class="cart-item-image">
        <div class="cart-item-info">
          <div class="cart-item-name">${item.nombre}</div>
          <div class="cart-item-price">
            Precio: CLP ${item.precio.toLocaleString('es-CL')} × ${item.cantidad} = CLP ${subtotal.toLocaleString('es-CL')}
          </div>
        </div>
        <div>
          <input type="number" value="${item.cantidad}" min="1" 
            onchange="actualizarCantidad(${item.id}, this.value)"
            style="width: 60px; padding: 8px; border: 1px solid #00d4ff; background-color: #1a2a4a; color: #00d4ff; border-radius: 4px;">
          <button class="btn-remove" onclick="eliminarDelCarrito(${item.id})">
            Eliminar
          </button>
        </div>
      </div>
    `;
  });

  container.innerHTML = html;
  // sincronizar panel lateral
  renderizarSidebar();

  const summary = document.createElement('div');
  summary.className = 'cart-summary';
    const ivaAmount = Math.round(total * 0.19);
  const totalWithIva = Math.round(total * 1.19);
  summary.innerHTML = `
    <div class="summary-row">
      <span>Subtotal:</span>
      <span>CLP ${total.toLocaleString('es-CL')}</span>
    </div>
    <div class="summary-row">
      <span>Impuesto (IVA 19%):</span>
      <span>CLP ${ivaAmount.toLocaleString('es-CL')}</span>
    </div>
    <div class="summary-total">
      <span>Total: CLP ${totalWithIva.toLocaleString('es-CL')}</span>
    </div>
    <button class="btn btn-primary-custom btn-lg mt-4 w-100" onclick="procederPago()">
      Proceder al Pago
    </button>
  `;
  container.appendChild(summary);
}

// Actualizar cantidad de producto en carrito
function actualizarCantidad(id, cantidad) {
  const producto = carrito.find((p) => p.id === id);
  if (producto) {
    const nuevaCantidad = parseInt(cantidad);
    if (nuevaCantidad > 0) {
      producto.cantidad = nuevaCantidad;
      guardarCarrito();
      renderizarCarrito();
      actualizarContadorCarrito();
    }
  }
}

// Eliminar producto del carrito
function eliminarDelCarrito(id) {
  if (confirm('¿Deseas eliminar este producto del carrito?')) {
    carrito = carrito.filter((p) => p.id !== id);
    guardarCarrito();
    renderizarCarrito();
    mostrarNotificacion('Producto eliminado del carrito');
    actualizarContadorCarrito();
  }
}

// Proceder al pago (simulado)
function procederPago() {
  alert('✅ ¡Compra completada!\n\nGracias por tu compra en FipoTechPro Solutions.\n\nTu pedido ha sido procesado exitosamente.');
  carrito = [];
  guardarCarrito();
  mostrarHome();
}

// Cargar detalle del producto desde URL
async function cargarDetalleProducto() {
  const urlParams = new URLSearchParams(window.location.search);
  const productId = parseInt(urlParams.get('id'));
  
  if (!productId) {
    document.getElementById('product-detail').innerHTML = '<p>Producto no encontrado.</p>';
    return;
  }

  try {
    const response = await fetch('./data/productos.json');
    const productos = await response.json();
    const producto = productos.find(p => p.id === productId);
    
    if (!producto) {
      document.getElementById('product-detail').innerHTML = '<p>Producto no encontrado.</p>';
      return;
    }

    const container = document.getElementById('product-detail');
    container.innerHTML = `
      <div class="row">
        <div class="col-md-6 mb-4 mb-md-0">
          <img src="${producto.imagen}" alt="${producto.nombre}" class="img-fluid rounded" style="border: 2px solid var(--accent-color);">
        </div>
        <div class="col-md-6">
          <h2 style="color: #00d4ff; margin-bottom: 20px;">${producto.nombre}</h2>
          <div style="color: #00d4ff; font-size: 2rem; font-weight: bold; margin: 20px 0;">CLP ${producto.precio.toLocaleString('es-CL')}</div>
          <p style="line-height: 1.8; margin-bottom: 20px;">${producto.descripcion}</p>
          <h4 style="color: #00d4ff; margin-top: 30px; margin-bottom: 15px;">Detalles del Servicio</h4>
          <div style="margin-bottom: 30px;">
            ${Object.entries(producto.especificaciones).map(([key, value]) => `
              <div style="padding: 10px 0; border-bottom: 1px solid rgba(0, 212, 255, 0.2);">
                <span style="color: #00d4ff; font-weight: bold;">${key.charAt(0).toUpperCase() + key.slice(1)}:</span> ${value}
              </div>
            `).join('')}
          </div>
          <div class="d-flex gap-3">
            <button class="btn btn-custom btn-lg" onclick="agregarAlCarrito(${producto.id}); mostrarNotificacion('${producto.nombre} agregado al carrito!');">
              Agregar al Carrito
            </button>
            <a href="index.html" class="btn btn-outline-light btn-lg">Volver al Catálogo</a>
          </div>
        </div>
      </div>
    `;
  } catch (error) {
    console.error('Error al cargar detalle del producto:', error);
    document.getElementById('product-detail').innerHTML = '<p>Error al cargar el producto.</p>';
  }
}

// Renderizar carrito completo para la página de carrito
function renderizarCarritoCompleto() {
  const container = document.getElementById('cart-content');
  if (!container) return;

  if (carrito.length === 0) {
    container.innerHTML = `
      <div class="text-center py-5">
        <h3>💻 Tu carrito está vacío</h3>
        <p>¡Explora nuestros servicios informáticos profesionales!</p>
        <a href="index.html" class="btn btn-primary-custom btn-lg">Volver al Catálogo</a>
      </div>
    `;
    return;
  }

  let html = '<div class="row">';
  let total = 0;

  carrito.forEach((item) => {
    const subtotal = item.precio * item.cantidad;
    total += subtotal;

    html += `
      <div class="col-12 mb-3">
        <div class="card" style="background-color: var(--card-bg); border: 1px solid var(--accent-color);">
          <div class="card-body">
            <div class="row align-items-center">
              <div class="col-md-2">
                <img src="${item.imagen}" alt="${item.nombre}" class="img-fluid rounded">
              </div>
              <div class="col-md-4">
                <h5 class="card-title" style="color: #00d4ff;">${item.nombre}</h5>
                <p class="card-text">Precio: CLP ${item.precio.toLocaleString('es-CL')}</p>
              </div>
              <div class="col-md-3">
                <div class="d-flex align-items-center">
                  <button class="btn btn-outline-light me-2" onclick="actualizarCantidad(${item.id}, ${item.cantidad - 1})">-</button>
                  <input type="number" value="${item.cantidad}" min="1" 
                    onchange="actualizarCantidad(${item.id}, this.value)"
                    class="form-control text-center" style="width: 80px; background-color: var(--primary-color); color: var(--text-light); border: 1px solid var(--accent-color);">
                  <button class="btn btn-outline-light ms-2" onclick="actualizarCantidad(${item.id}, ${item.cantidad + 1})">+</button>
                </div>
              </div>
              <div class="col-md-2">
                <p class="mb-0">Subtotal: CLP ${subtotal.toLocaleString('es-CL')}</p>
              </div>
              <div class="col-md-1">
                <button class="btn btn-danger" onclick="eliminarDelCarrito(${item.id})">✕</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  });

  html += '</div>';

  const ivaAmount = Math.round(total * 0.19);
  const totalWithIva = Math.round(total * 1.19);
  html += `
    <div class="row mt-4">
      <div class="col-md-6 offset-md-6">
        <div class="card" style="background-color: var(--card-bg); border: 1px solid var(--accent-color);">
          <div class="card-body">
            <div class="d-flex justify-content-between">
              <span>Subtotal:</span>
              <span>CLP ${total.toLocaleString('es-CL')}</span>
            </div>
            <div class="d-flex justify-content-between">
              <span>IVA 19%:</span>
              <span>CLP ${ivaAmount.toLocaleString('es-CL')}</span>
            </div>
            <hr style="border-color: var(--accent-color);">
            <div class="d-flex justify-content-between">
              <strong>Total:</strong>
              <strong style="color: #00d4ff;">CLP ${totalWithIva.toLocaleString('es-CL')}</strong>
            </div>
            <button class="btn btn-primary-custom btn-lg w-100 mt-3" onclick="procederPago()">
              Proceder al Pago
            </button>
            <button class="btn btn-outline-danger w-100 mt-2" onclick="vaciarCarrito()">
              Vaciar Carrito
            </button>
          </div>
        </div>
      </div>
    </div>
  `;

  container.innerHTML = html;
}

// Inicializar
document.addEventListener('DOMContentLoaded', function () {
  cargarCarrito();
  cargarProductos();
  actualizarContadorCarrito();
  // Manejar envío del formulario de contacto: abrir cliente de correo con mailto
  try {
    const contactForm = document.querySelector('#contacto form');
    if (contactForm) {
      contactForm.addEventListener('submit', function (ev) {
        ev.preventDefault();
        const nombre = (document.getElementById('nombre') || {}).value || '';
        const email = (document.getElementById('email') || {}).value || '';
        const mensaje = (document.getElementById('mensaje') || {}).value || '';

        const subject = `Contacto desde web: ${nombre || 'Mensaje de visitante'}`;
        const body = `Nombre: ${nombre}\nEmail: ${email}\n\n${mensaje}`;

        const to = 'carlosfeliposo@gmail.com';
        const mailto = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

        // Abrir cliente de correo
        window.location.href = mailto;
        mostrarNotificacion('Se abrirá tu cliente de correo para enviar el mensaje.');
      });
    }
  } catch (err) {
    console.error('Error al configurar el formulario de contacto:', err);
  }
});
