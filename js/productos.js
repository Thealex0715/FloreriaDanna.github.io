    // ...existing code...
// Menú hamburguesa y CARRITO DE COMPRAS
window.addEventListener('load', () => {
    // --- BÚSQUEDA DE PRODUCTOS ---
    const searchInput = document.getElementById('searchInput');
    const searchInputMobile = document.getElementById('searchInputMobile');
    const productCards = document.querySelectorAll('.product-card');

    function filterProducts(search) {
        const searchValue = search.trim().toLowerCase();
        productCards.forEach(card => {
            const name = card.dataset.name ? card.dataset.name.toLowerCase() : '';
            card.style.display = (!searchValue || name.includes(searchValue)) ? '' : 'none';
        });
    }
    if (searchInput) searchInput.addEventListener('input', e => filterProducts(e.target.value));
    if (searchInputMobile) searchInputMobile.addEventListener('input', e => filterProducts(e.target.value));
    // --- CARD BTN y MODAL ---
    const cardBtn = document.getElementById('cardBtn');
    const cardDetail = document.getElementById('cardDetail');
    const closeCardDetail = document.getElementById('closeCardDetail');
    const cardForm = document.getElementById('cardForm');
    const cardMessage = document.getElementById('cardMessage');
    if (cardBtn && cardDetail && paymentMethods) {
        cardBtn.addEventListener('click', function () {
            cardDetail.classList.remove('hidden');
            cardDetail.classList.add('flex');
            paymentMethods.classList.add('hidden');
        });
    }
    if (closeCardDetail && cardDetail && paymentMethods) {
        closeCardDetail.addEventListener('click', function () {
            cardDetail.classList.add('hidden');
            cardDetail.classList.remove('flex');
            paymentMethods.classList.remove('hidden');
            if (cardMessage) cardMessage.textContent = '';
            if (cardForm) cardForm.reset();
        });
    }
    if (cardForm) {
        cardForm.addEventListener('submit', function (e) {
            e.preventDefault();
            // Validación simple
            const name = cardForm.cardName.value.trim();
            const number = cardForm.cardNumber.value.replace(/\s+/g, '');
            const expiry = cardForm.cardExpiry.value.trim();
            const cvv = cardForm.cardCVV.value.trim();
            if (!name || !number.match(/^\d{13,19}$/) || !expiry.match(/^(0[1-9]|1[0-2])\/\d{2}$/) || !cvv.match(/^\d{3,4}$/)) {
                cardMessage.textContent = 'Por favor, completa todos los datos correctamente.';
                cardMessage.style.color = '#d32f2f';
                return;
            }
            cardMessage.textContent = 'Pago procesado correctamente (simulado).';
            cardMessage.style.color = '#388e3c';
            setTimeout(() => {
                cardDetail.classList.add('hidden');
                cardDetail.classList.remove('flex');
                paymentMethods.classList.remove('hidden');
                cardMessage.textContent = '';
                cardForm.reset();
            }, 1800);
        });
    }
    // Menú hamburguesa
    const menuBtn = document.getElementById('menuBtn');
    const mainNav = document.getElementById('mainNav');
    menuBtn.addEventListener('click', () => {
        const isOpen = mainNav.classList.toggle('hidden');
        menuBtn.setAttribute('aria-expanded', !isOpen);
    });
    document.addEventListener('click', (e) => {
        if (!mainNav.contains(e.target) && !menuBtn.contains(e.target) && window.innerWidth < 640) {
            if (!mainNav.classList.contains('hidden')) mainNav.classList.add('hidden');
            menuBtn.setAttribute('aria-expanded', false);
        }
    });
    window.addEventListener('resize', () => {
        if (window.innerWidth >= 640) {
            mainNav.classList.remove('hidden');
            menuBtn.setAttribute('aria-expanded', true);
        } else {
            mainNav.classList.add('hidden');
            menuBtn.setAttribute('aria-expanded', false);
        }
    });

    // --- CARRITO DE COMPRAS ---
    let cart = [];
    let couponApplied = null;
    // --- PLIN BTN y MODAL ---
    const plinBtn = document.getElementById('plinBtn');
    const plinDetail = document.getElementById('plinDetail');
    const closePlinDetail = document.getElementById('closePlinDetail');
    const plinMonto = document.getElementById('plinMonto');
    if (plinBtn && plinDetail && plinMonto && paymentMethods) {
        plinBtn.addEventListener('click', function () {
            let total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
            if (couponApplied) {
                total = total * (1 - couponApplied.discount);
            }
            plinMonto.textContent = `S/ ${total.toFixed(2)}`;
            plinDetail.classList.remove('hidden');
            plinDetail.classList.add('flex');
            paymentMethods.classList.add('hidden');
        });
    }
    if (closePlinDetail && plinDetail && paymentMethods) {
        closePlinDetail.addEventListener('click', function () {
            plinDetail.classList.add('hidden');
            plinDetail.classList.remove('flex');
            paymentMethods.classList.remove('hidden');
        });
    }
    // --- YAPE BTN y MODAL ---
    const yapeBtn = document.getElementById('yapeBtn');
    const yapeDetail = document.getElementById('yapeDetail');
    const closeYapeDetail = document.getElementById('closeYapeDetail');
    const yapeMonto = document.getElementById('yapeMonto');
    if (yapeBtn && yapeDetail && yapeMonto && paymentMethods) {
        yapeBtn.addEventListener('click', function () {
            let total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
            if (couponApplied) {
                total = total * (1 - couponApplied.discount);
            }
            yapeMonto.textContent = `S/ ${total.toFixed(2)}`;
            yapeDetail.classList.remove('hidden');
            yapeDetail.classList.add('flex');
            paymentMethods.classList.add('hidden');
        });
    }
    if (closeYapeDetail && yapeDetail && paymentMethods) {
        closeYapeDetail.addEventListener('click', function () {
            yapeDetail.classList.add('hidden');
            yapeDetail.classList.remove('flex');
            paymentMethods.classList.remove('hidden');
        });
    }
    const coupons = {
        "FLOR20": 0.20,
        "DANNA10": 0.10,
        "PRIMAVERA5": 0.05
    };
    const cartCounter = document.getElementById('cartCounter');
    const cartCounterBadge = document.getElementById('cartCounterBadge');
    const cartModal = document.getElementById('cartModal');
    const cartItemsContainer = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    const closeCartBtn = document.getElementById('closeCartBtn');
    const btnsAddCart = document.querySelectorAll('.btn-add-cart');
    const couponInput = document.getElementById('couponInput');
    const applyCouponBtn = document.getElementById('applyCouponBtn');
    const couponMessage = document.getElementById('couponMessage');
    const payNowBtn = document.getElementById('payNowBtn');

    function updateCartCounter() {
        const totalQty = cart.reduce((acc, item) => acc + item.quantity, 0);
        cartCounter.dataset.count = totalQty;
        cartCounter.setAttribute('aria-label', `Carrito de compras con ${totalQty} productos`);
        if (cartCounterBadge) cartCounterBadge.textContent = totalQty > 0 ? totalQty : '';
    }

    function renderCart() {
        cartItemsContainer.innerHTML = '';
        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '<p>Tu carrito está vacío.</p>';
            cartTotal.textContent = 'Total: 0 SOLES';
            return;
        }
        cart.forEach(item => {
            const itemDiv = document.createElement('div');
            itemDiv.className = 'cart-item';
            itemDiv.setAttribute('role', 'listitem');
            itemDiv.innerHTML = `
				<div class="cart-item-details">
					<div class="cart-item-name">${item.name}</div>
					<div class="cart-item-qty">Cantidad: ${item.quantity}</div>
				</div>
				<div class="flex items-center gap-2">
					<span class="cart-item-price">${(item.price * item.quantity).toFixed(2)}</span>
					<button class="btn-remove" aria-label="Eliminar ${item.name} del carrito" data-id="${item.id}">
						<svg xmlns='http://www.w3.org/2000/svg' class='w-5 h-5 text-red-600 hover:text-red-800' fill='none' viewBox='0 0 24 24' stroke='currentColor'>
						<path stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6M1 7h22M8 7V5a2 2 0 012-2h4a2 2 0 012 2v2' />
						</svg>
					</button>
				</div>
			`;
            cartItemsContainer.appendChild(itemDiv);
        });
        updateTotal();
    }

    function updateTotal() {
        let total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
        if (couponApplied) {
            total = total * (1 - couponApplied.discount);
        }
        cartTotal.textContent = `Total: ${total.toFixed(2)} SOLES`;
    }

    function addToCart(id, name, price) {
        const existingItem = cart.find(item => item.id === id);
        if (existingItem) {
            existingItem.quantity++;
        } else {
            cart.push({ id, name, price, quantity: 1 });
        }
        couponApplied = null;
        if (couponInput) couponInput.value = '';
        if (couponMessage) couponMessage.textContent = '';
        updateCartCounter();
        renderCart();
        openCart();
    }

    function removeFromCart(id) {
        cart = cart.filter(item => item.id !== id);
        updateCartCounter();
        renderCart();
    }

    function openCart() {
        cartModal.classList.add('active');
        cartModal.setAttribute('aria-hidden', 'false');
        cartModal.classList.remove('translate-x-full');
    }
    function closeCart() {
        cartModal.classList.remove('active');
        cartModal.setAttribute('aria-hidden', 'true');
        cartModal.classList.add('translate-x-full');
    }

    btnsAddCart.forEach(button => {
        button.addEventListener('click', (e) => {
            const card = e.target.closest('.product-card');
            const id = Number(card.dataset.id);
            const name = card.dataset.name;
            const price = Number(card.dataset.price);
            addToCart(id, name, price);
            cartCounter.classList.add('cart-animate');
            setTimeout(() => {
                cartCounter.classList.remove('cart-animate');
            }, 500);
        });
    });

    cartItemsContainer.addEventListener('click', (e) => {
        let btn = e.target;
        // Si el clic fue en el SVG o path, buscar el botón padre
        if (!btn.classList.contains('btn-remove')) {
            btn = btn.closest('.btn-remove');
        }
        if (btn && btn.classList.contains('btn-remove')) {
            const id = Number(btn.dataset.id);
            removeFromCart(id);
        }
    });

    cartCounter.addEventListener('click', () => {
        openCart();
    });
    closeCartBtn.addEventListener('click', closeCart);

    if (applyCouponBtn) {
        applyCouponBtn.addEventListener('click', () => {
            const code = couponInput.value.trim().toUpperCase();
            if (!code) {
                couponMessage.style.color = '#d32f2f';
                couponMessage.textContent = 'Por favor ingresa un código.';
                return;
            }
            if (!cart.length) {
                couponMessage.style.color = '#d32f2f';
                couponMessage.textContent = 'Agrega productos antes de aplicar un cupón.';
                return;
            }
            if (coupons[code]) {
                couponApplied = { code, discount: coupons[code] };
                couponMessage.style.color = '#388e3c';
                couponMessage.textContent = `Cupón ${code} aplicado: ${coupons[code] * 100}% de descuento`;
                updateTotal();
            } else {
                couponApplied = null;
                couponMessage.style.color = '#d32f2f';
                couponMessage.textContent = 'Código inválido.';
                updateTotal();
            }
        });
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && cartModal.classList.contains('active')) {
            closeCart();
        }
    });


    // Modal métodos de pago
    const paymentModal = document.getElementById('paymentModal');
    const closePaymentModal = document.getElementById('closePaymentModal');

    if (payNowBtn) {
        payNowBtn.addEventListener('click', () => {
            if (!cart.length) {
                // Mostrar advertencia si el carrito está vacío
                payNowBtn.disabled = true;
                payNowBtn.textContent = 'Falta agregar productos';
                payNowBtn.classList.add('bg-red-500', 'hover:bg-red-700');
                setTimeout(() => {
                    payNowBtn.disabled = false;
                    payNowBtn.textContent = 'Pagar ahora';
                    payNowBtn.classList.remove('bg-red-500', 'hover:bg-red-700');
                }, 1800);
                return;
            }
            if (paymentModal) {
                const modalBox = paymentModal.firstElementChild;
                if (modalBox) {
                    // Always reset both animation classes before showing
                    modalBox.classList.remove('modal-animate-in', 'modal-animate-out');
                    // Force reflow to restart animation
                    void modalBox.offsetWidth;
                    modalBox.classList.add('modal-animate-in');
                }
                paymentModal.classList.remove('opacity-0', 'pointer-events-none');
                paymentModal.setAttribute('aria-hidden', 'false');
            }
        });
    }
    if (closePaymentModal) {
        closePaymentModal.addEventListener('click', () => {
            const modalBox = paymentModal.firstElementChild;
            if (modalBox) {
                modalBox.classList.remove('modal-animate-in');
                modalBox.classList.add('modal-animate-out');
                setTimeout(() => {
                    modalBox.classList.remove('modal-animate-out');
                    paymentModal.classList.add('opacity-0', 'pointer-events-none');
                    paymentModal.setAttribute('aria-hidden', 'true');
                }, 250);
            } else {
                paymentModal.classList.add('opacity-0', 'pointer-events-none');
                paymentModal.setAttribute('aria-hidden', 'true');
            }
        });
    }
    // Cerrar modal de pago con Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && paymentModal && !paymentModal.classList.contains('opacity-0')) {
            paymentModal.classList.add('opacity-0', 'pointer-events-none');
            paymentModal.setAttribute('aria-hidden', 'true');
        }
    });

    // Inicialización
    updateCartCounter();
                        // --- PLIN BTN y MODAL ---
    renderCart();
});
