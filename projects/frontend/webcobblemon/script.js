let cart = [];

// Alternar carrito
function toggleCart() {
    document.getElementById('cart-modal').classList.toggle('active');
}

// Añadir al carrito (Con límite de 1 Pase)
function addToCart(id, name, price) {
    if (id === 2 && cart.some(item => item.id === 2)) {
        alert("⚠️ ¡Solo puedes activar 1 Pase de Batalla por cuenta!");
        return;
    }
    cart.push({ id, name, price });
    updateCartUI();
}

// --- FUNCIÓN NUEVA: VACIAR CARRITO ---
function clearCart() {
    if (cart.length === 0) return;
    
    // Preguntar antes de borrar todo
    if (confirm("¿Estás seguro de que quieres vaciar el carrito?")) {
        cart = []; // Reinicia el array a vacío
        updateCartUI(); // Actualiza la vista
    }
}

// Actualizar UI
function updateCartUI() {
    const container = document.getElementById('cart-items-container');
    const totalElement = document.getElementById('cart-total');
    const countElement = document.getElementById('cart-count');
    
    container.innerHTML = '';
    let total = 0;

    cart.forEach((item, index) => {
        total += item.price;
        container.innerHTML += `
            <div class="cart-item">
                <div>
                    <h4 style="font-family: 'Rajdhani'; color: white;">${item.name}</h4>
                    <p style="color: var(--secondary); font-weight: bold;">$${item.price.toFixed(2)}</p>
                </div>
                <button onclick="removeFromCart(${index})" style="background:none; border:none; color:#555; cursor:pointer; font-size: 1.1rem; transition: 0.3s;">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `;
    });

    totalElement.innerText = total.toFixed(2);
    countElement.innerText = cart.length;
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartUI();
}

// Copiar IP
function copyIP() {
    const ip = "MC.POKECRAFT.LAT";
    navigator.clipboard.writeText(ip).then(() => {
        alert("¡IP copiada! Pégala en tu Minecraft.");
    });
}

// Descargar Modpack
function downloadModpack() {
    const link = "https://www.mediafire.com/tu-modpack-cobbleverse";
    window.open(link, '_blank');
}

// Checkout
function checkout() {
    if(cart.length === 0) {
        alert("Tu carrito está vacío.");
        return;
    }
    window.location.href = "https://depositameaca.cl";
}

// Modal Logic
function openModsModal() {
    document.getElementById('modsModal').classList.add('active');
    document.body.style.overflow = 'hidden';
}
function closeModsModal() {
    document.getElementById('modsModal').classList.remove('active');
    document.body.style.overflow = 'auto';
}
document.getElementById('modsModal').addEventListener('click', function(e) {
    if (e.target === this) closeModsModal();
});