const CONFIG = {
    APP_NAME: 'Cafeteria Premium',
    VERSION: '2.0.0',
    STORAGE: {
        USERS: 'cafe_dark_users',
        PRODUCTS: 'cafe_dark_products',
        ORDERS: 'cafe_dark_orders',
        SESSION: 'cafe_dark_session'
    },
    CURRENCY: 'R$',
    DELIVERY_FEE: 4.90,
    VALID_CATEGORIES: ['cafes', 'especiais', 'lanches', 'doces', 'bebidas'],
    SESSION_EXPIRY_HOURS: 24
};



function formatPrice(price) {
    return `${CONFIG.CURRENCY} ${price.toFixed(2).replace('.', ',')}`;
}

function generateId() {
    return Date.now() + '-' + Math.random().toString(36).substr(2, 9);
}

function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    let icon = '<i class="fas fa-info-circle"></i>';
    if (type === 'success') icon = '<i class="fas fa-check-circle"></i>';
    else if (type === 'error') icon = '<i class="fas fa-times-circle"></i>';
    else if (type === 'warning') icon = '<i class="fas fa-exclamation-triangle"></i>';
    
    toast.innerHTML = `<span style="margin-right: 10px;">${icon}</span><span>${message}</span>`;
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => toast.remove(), 300);
    }, 3500);
}

function formatDate(date) {
    const d = new Date(date);
    return d.toLocaleString('pt-BR', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

function getStatusText(status) {
    const statusMap = {
        pending: 'Pendente',
        preparing: 'Preparando',
        ready: 'Pronto para retirada',
        delivered: 'Entregue',
        cancelled: 'Cancelado',
        rejected: 'Rejeitado'
    };
    return statusMap[status] || status;
}

function isValidEmail(email) {
    return /^[^\s@]+@([^\s@]+\.)+[^\s@]+$/.test(email);
}



function initDatabase() {
    if (!localStorage.getItem(CONFIG.STORAGE.USERS)) {
        const users = [
            {
                id: generateId(),
                name: 'Administrador',
                email: 'admin@cafeteria.com',
                password: btoa('admin123'),
                role: 'admin',
                avatar: 'https://ui-avatars.com/api/?name=Admin&background=C6A43F&color=000&bold=true',
                createdAt: new Date().toISOString()
            },
            {
                id: generateId(),
                name: 'Ana Costa',
                email: 'ana@email.com',
                password: btoa('123456'),
                role: 'client',
                avatar: 'https://ui-avatars.com/api/?name=Ana+Costa&background=2A2A2A&color=C6A43F&bold=true',
                createdAt: new Date().toISOString()
            },
            {
                id: generateId(),
                name: 'Carlos Mendes',
                email: 'carlos@email.com',
                password: btoa('123456'),
                role: 'client',
                avatar: 'https://ui-avatars.com/api/?name=Carlos+Mendes&background=2A2A2A&color=C6A43F&bold=true',
                createdAt: new Date().toISOString()
            }
        ];
        localStorage.setItem(CONFIG.STORAGE.USERS, JSON.stringify(users));
    }
    
    if (!localStorage.getItem(CONFIG.STORAGE.PRODUCTS)) {
        const products = [
            {
                id: generateId(),
                name: 'Espresso Cremoso',
                price: 6.90,
                category: 'cafes',
                description: 'Café espresso com creme aveludado e notas intensas de chocolate amargo',
                image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=400',
                badge: 'Mais Pedido',
                stock: 50,
                featured: true,
                active: true
            },
            {
                id: generateId(),
                name: 'Cappuccino Italiano',
                price: 14.90,
                category: 'cafes',
                description: 'Cappuccino tradicional italiano com canela e cacau 70%',
                image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400',
                badge: 'Premium',
                stock: 40,
                featured: true,
                active: true
            },
            {
                id: generateId(),
                name: 'Latte Macchiato',
                price: 12.90,
                category: 'cafes',
                description: 'Leite vaporizado com espresso e caramelo salgado',
                image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400',
                stock: 45,
                featured: true,
                active: true
            },
            {
                id: generateId(),
                name: 'Affogato al Caffè',
                price: 22.90,
                category: 'especiais',
                description: 'Sorvete de baunilha artesanal com espresso quente',
                image: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=400',
                badge: 'Assinatura',
                stock: 25,
                featured: true,
                active: true
            },
            {
                id: generateId(),
                name: 'Irish Coffee',
                price: 28.90,
                category: 'especiais',
                description: 'Café com whisky irlandês, creme de leite e açúcar mascavo',
                image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=400',
                badge: '+18',
                stock: 20,
                featured: false,
                active: true
            },
            {
                id: generateId(),
                name: 'Croissant de Manteiga',
                price: 11.90,
                category: 'lanches',
                description: 'Croissant folhado feito com manteiga francesa AOP',
                image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400',
                stock: 35,
                featured: false,
                active: true
            },
            {
                id: generateId(),
                name: 'Tostado de Abacate',
                price: 24.90,
                category: 'lanches',
                description: 'Pão sourdough com abacate, ovo pochê e temperos especiais',
                image: 'https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?w=400',
                badge: 'Saudável',
                stock: 15,
                featured: false,
                active: true
            },
            {
                id: generateId(),
                name: 'Cheesecake de Frutas Vermelhas',
                price: 18.90,
                category: 'doces',
                description: 'Cheesecake cremoso com calda de frutas vermelhas e crumble',
                image: 'https://media.istockphoto.com/id/999131702/pt/foto/cheese-cake.jpg?s=2048x2048&w=is&k=20&c=JZHREnOL1bxrlryo7ZOoAL_rch-hokv37ZvhRVR0P3w=',
                stock: 20,
                featured: true,
                active: true
            },
            {
                id: generateId(),
                name: 'Brownie de Chocolate',
                price: 12.90,
                category: 'doces',
                description: 'Brownie belga com sorvete de creme e calda de chocolate',
                image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=400',
                stock: 30,
                featured: false,
                active: true
            },
            {
                id: generateId(),
                name: 'Chai Latte',
                price: 13.90,
                category: 'bebidas',
                description: 'Chá preto com especiarias, leite vaporizado e mel',
                image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?w=400',
                stock: 40,
                featured: false,
                active: true
            },
            {
                id: generateId(),
                name: 'Suco Detox Verde',
                price: 12.90,
                category: 'bebidas',
                description: 'Couve, maçã verde, gengibre, limão e hortelã',
                image: 'https://images.unsplash.com/photo-1610970881699-44a5587cabec?w=400',
                stock: 25,
                featured: false,
                active: true
            }
        ];
        localStorage.setItem(CONFIG.STORAGE.PRODUCTS, JSON.stringify(products));
    }
    
    if (!localStorage.getItem(CONFIG.STORAGE.ORDERS)) {
        localStorage.setItem(CONFIG.STORAGE.ORDERS, JSON.stringify([]));
    }
}

function getUsers() {
    return JSON.parse(localStorage.getItem(CONFIG.STORAGE.USERS));
}

function getProducts() {
    return JSON.parse(localStorage.getItem(CONFIG.STORAGE.PRODUCTS));
}

function getOrders() {
    return JSON.parse(localStorage.getItem(CONFIG.STORAGE.ORDERS));
}

function saveUsers(users) {
    localStorage.setItem(CONFIG.STORAGE.USERS, JSON.stringify(users));
}

function saveProducts(products) {
    localStorage.setItem(CONFIG.STORAGE.PRODUCTS, JSON.stringify(products));
}

function saveOrders(orders) {
    localStorage.setItem(CONFIG.STORAGE.ORDERS, JSON.stringify(orders));
}



function login(email, password) {
    const users = getUsers();
    const user = users.find(u => u.email === email && atob(u.password) === password);
    
    if (!user) {
        showToast('Email ou senha incorretos', 'error');
        return false;
    }
    
    const sessionData = {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        avatar: user.avatar,
        loginTime: new Date().toISOString(),
        expiresAt: new Date(Date.now() + CONFIG.SESSION_EXPIRY_HOURS * 60 * 60 * 1000).toISOString()
    };
    
    sessionStorage.setItem(CONFIG.STORAGE.SESSION, JSON.stringify(sessionData));
    document.cookie = `userSession=${btoa(JSON.stringify({ id: user.id, email: user.email }))}; max-age=604800; path=/; SameSite=Lax`;
    
    showToast(`Bem-vindo(a), ${user.name}!`, 'success');
    setTimeout(() => window.location.href = 'dashboard.html', 500);
    return true;
}

function register(userData) {
    const users = getUsers();
    
    if (!userData.name || userData.name.length < 3) {
        showToast('Nome deve ter pelo menos 3 caracteres', 'error');
        return false;
    }
    
    if (!isValidEmail(userData.email)) {
        showToast('Email inválido', 'error');
        return false;
    }
    
    if (users.find(u => u.email === userData.email)) {
        showToast('Este email já está cadastrado', 'error');
        return false;
    }
    
    if (userData.password !== userData.confirmPassword) {
        showToast('As senhas não coincidem', 'error');
        return false;
    }
    
    if (userData.password.length < 6) {
        showToast('A senha deve ter pelo menos 6 caracteres', 'error');
        return false;
    }
    
    const newUser = {
        id: generateId(),
        name: userData.name,
        email: userData.email,
        password: btoa(userData.password),
        role: 'client',
        avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(userData.name)}&background=2A2A2A&color=C6A43F&bold=true`,
        createdAt: new Date().toISOString()
    };
    
    users.push(newUser);
    saveUsers(users);
    
    showToast('Cadastro realizado com sucesso! Faça login.', 'success');
    setTimeout(() => window.location.href = 'login.html', 1500);
    return true;
}

function getCurrentUser() {
    const session = sessionStorage.getItem(CONFIG.STORAGE.SESSION);
    if (session) {
        const data = JSON.parse(session);
        if (new Date(data.expiresAt) > new Date()) {
            return data;
        } else {
            logout();
            return null;
        }
    }
    
    const cookies = document.cookie.split(';');
    const userCookie = cookies.find(c => c.trim().startsWith('userSession='));
    if (userCookie) {
        try {
            const userData = JSON.parse(atob(userCookie.split('=')[1]));
            const user = getUsers().find(u => u.id === userData.id);
            if (user) {
                const newSession = {
                    id: user.id,
                    name: user.name,
                    email: user.email,
                    role: user.role,
                    avatar: user.avatar,
                    loginTime: new Date().toISOString(),
                    expiresAt: new Date(Date.now() + CONFIG.SESSION_EXPIRY_HOURS * 60 * 60 * 1000).toISOString()
                };
                sessionStorage.setItem(CONFIG.STORAGE.SESSION, JSON.stringify(newSession));
                return newSession;
            }
        } catch (e) {
            return null;
        }
    }
    
    return null;
}

function isLoggedIn() {
    return !!getCurrentUser();
}

function isAdmin() {
    const user = getCurrentUser();
    return user && user.role === 'admin';
}

function logout() {
    sessionStorage.removeItem(CONFIG.STORAGE.SESSION);
    document.cookie = 'userSession=; max-age=0; path=/';
    showToast('Você saiu do sistema', 'info');
    window.location.href = 'index.html';
}



let cartItems = [];

function loadCart() {
    const saved = sessionStorage.getItem('cafe_dark_cart');
    cartItems = saved ? JSON.parse(saved) : [];
    updateCartUI();
}

function saveCart() {
    sessionStorage.setItem('cafe_dark_cart', JSON.stringify(cartItems));
    updateCartUI();
}

function addToCart(product, quantity = 1) {
    if (!isLoggedIn()) {
        showToast('Faça login para adicionar itens ao carrinho', 'warning');
        setTimeout(() => window.location.href = 'login.html', 1500);
        return false;
    }
    
    if (!product) {
        showToast('Produto inválido', 'error');
        return false;
    }
    
    if (product.stock <= 0) {
        showToast('Produto sem estoque disponível', 'warning');
        return false;
    }
    
    const existing = cartItems.find(item => item.id === product.id);
    if (existing) {
        existing.quantity += quantity;
    } else {
        cartItems.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: quantity
        });
    }
    
    saveCart();
    showToast(`${product.name} adicionado ao carrinho`, 'success');
    animateCartIcon();
    return true;
}

function removeFromCart(productId) {
    cartItems = cartItems.filter(item => item.id !== productId);
    saveCart();
    showToast('Item removido do carrinho', 'info');
}

function updateCartQuantity(productId, quantity) {
    const item = cartItems.find(item => item.id === productId);
    if (item) {
        if (quantity <= 0) {
            removeFromCart(productId);
        } else {
            item.quantity = quantity;
            saveCart();
        }
    }
}

function getCartSubtotal() {
    return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
}

function getCartTotal() {
    return getCartSubtotal() + CONFIG.DELIVERY_FEE;
}

function getTotalItems() {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
}

function clearCart() {
    cartItems = [];
    saveCart();
}

function updateCartUI() {
    const counters = document.querySelectorAll('.cart-count');
    const totalItems = getTotalItems();
    counters.forEach(counter => {
        counter.textContent = totalItems;
        counter.style.display = totalItems > 0 ? 'inline-flex' : 'none';
    });
    renderCartSidebar();
}

function renderCartSidebar() {
    const container = document.getElementById('cart-items-container');
    const subtotalElement = document.getElementById('cart-subtotal');
    const totalElement = document.getElementById('cart-total-amount');
    
    if (!container) return;
    
    if (cartItems.length === 0) {
        container.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-cart" style="font-size: 3rem; color: #666;"></i>
                <p>Seu carrinho está vazio</p>
                <button class="btn btn-outline" onclick="closeCart()"><i class="fas fa-utensils"></i> Explorar cardápio</button>
            </div>
        `;
    } else {
        container.innerHTML = cartItems.map(item => `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                <div class="cart-item-details">
                    <div class="cart-item-title">${item.name}</div>
                    <div class="cart-item-price">${formatPrice(item.price)}</div>
                    <div class="cart-item-quantity">
                        <button class="quantity-btn" onclick="updateCartQuantity('${item.id}', ${item.quantity - 1})">
                            <i class="fas fa-minus"></i>
                        </button>
                        <span>${item.quantity}</span>
                        <button class="quantity-btn" onclick="updateCartQuantity('${item.id}', ${item.quantity + 1})">
                            <i class="fas fa-plus"></i>
                        </button>
                        <button class="quantity-btn" onclick="removeFromCart('${item.id}')">
                            <i class="fas fa-trash-alt"></i>
                        </button>
                    </div>
                </div>
                <div class="cart-item-total" style="font-weight: 600; color: var(--primary);">
                    ${formatPrice(item.price * item.quantity)}
                </div>
            </div>
        `).join('');
    }
    
    if (subtotalElement) {
        subtotalElement.textContent = formatPrice(getCartSubtotal());
    }
    
    if (totalElement) {
        totalElement.textContent = formatPrice(getCartTotal());
    }
}

function animateCartIcon() {
    const icon = document.querySelector('.cart-icon-btn');
    if (icon) {
        icon.style.transform = 'scale(1.1)';
        setTimeout(() => icon.style.transform = 'scale(1)', 200);
    }
}

function checkout() {
    if (!isLoggedIn()) {
        showToast('Faça login para finalizar o pedido', 'warning');
        setTimeout(() => window.location.href = 'login.html', 1000);
        return false;
    }
    
    if (cartItems.length === 0) {
        showToast('Seu carrinho está vazio', 'warning');
        return false;
    }
    
    const user = getCurrentUser();
    const orders = getOrders();
    
    const newOrder = {
        id: generateId(),
        userId: user.id,
        userName: user.name,
        items: [...cartItems],
        subtotal: getCartSubtotal(),
        deliveryFee: CONFIG.DELIVERY_FEE,
        total: getCartTotal(),
        status: 'pending',
        createdAt: new Date().toISOString()
    };
    
    orders.push(newOrder);
    saveOrders(orders);
    
    clearCart();
    showToast('Pedido realizado com sucesso!', 'success');
    setTimeout(() => window.location.href = 'dashboard.html', 1500);
    return true;
}



function getAllProducts() {
    return getProducts().filter(p => p.active !== false);
}

function getProductById(id) {
    return getProducts().find(p => p.id === id);
}

function getProductsByCategory(category) {
    return getAllProducts().filter(p => p.category === category);
}

function getFeaturedProducts() {
    return getAllProducts().filter(p => p.featured);
}

function createProduct(productData) {
    if (!isAdmin()) {
        showToast('Acesso negado', 'error');
        return false;
    }

    if (!productData.name || productData.name.trim().length < 2) {
        showToast('Nome do produto deve ter pelo menos 2 caracteres', 'error');
        return false;
    }
    
    if (!productData.price || isNaN(productData.price) || productData.price <= 0) {
        showToast('Preço deve ser um número maior que zero', 'error');
        return false;
    }
    
    if (!CONFIG.VALID_CATEGORIES.includes(productData.category)) {
        showToast(`Categoria inválida. Use: ${CONFIG.VALID_CATEGORIES.join(', ')}`, 'error');
        return false;
    }
    
    if (isNaN(productData.stock) || productData.stock < 0 || !Number.isInteger(Number(productData.stock))) {
        showToast('Estoque deve ser um número inteiro não negativo', 'error');
        return false;
    }

    const products = getProducts();
    const newProduct = {
        id: generateId(),
        ...productData,
        active: true,
        createdAt: new Date().toISOString()
    };
    products.push(newProduct);
    saveProducts(products);
    showToast('Produto criado com sucesso', 'success');
    return true;
}

function updateProduct(id, updates) {
    if (!isAdmin()) {
        showToast('Acesso negado', 'error');
        return false;
    }

    if (updates.name !== undefined && (!updates.name || updates.name.trim().length < 2)) {
        showToast('Nome deve ter pelo menos 2 caracteres', 'error');
        return false;
    }
    
    if (updates.price !== undefined && (isNaN(updates.price) || updates.price <= 0)) {
        showToast('Preço deve ser um número maior que zero', 'error');
        return false;
    }
    
    if (updates.category !== undefined && !CONFIG.VALID_CATEGORIES.includes(updates.category)) {
        showToast(`Categoria inválida. Use: ${CONFIG.VALID_CATEGORIES.join(', ')}`, 'error');
        return false;
    }
    
    if (updates.stock !== undefined && (isNaN(updates.stock) || updates.stock < 0 || !Number.isInteger(Number(updates.stock)))) {
        showToast('Estoque deve ser um número inteiro não negativo', 'error');
        return false;
    }

    const products = getProducts();
    const index = products.findIndex(p => p.id === id);
    if (index === -1) {
        showToast('Produto não encontrado', 'error');
        return false;
    }

    products[index] = { 
        ...products[index], 
        ...updates, 
        updatedAt: new Date().toISOString() 
    };
    saveProducts(products);
    showToast('Produto atualizado', 'success');
    return true;
}

function deleteProduct(id) {
    if (!isAdmin()) {
        showToast('Acesso negado', 'error');
        return false;
    }
    
    let products = getProducts();
    products = products.filter(p => p.id !== id);
    saveProducts(products);
    showToast('Produto removido', 'success');
    return true;
}



function loadDashboard() {
    const user = getCurrentUser();
    
    if (!user) {
        window.location.href = 'login.html';
        return;
    }
    
    // Atualizar informações do usuário
    document.querySelectorAll('.user-name').forEach(el => el.textContent = user.name);
    
    const userAvatar = document.querySelector('.user-avatar');
    if (userAvatar) userAvatar.src = user.avatar;
    
    const userEmail = document.querySelector('.user-email');
    if (userEmail) userEmail.textContent = user.email;
    
    if (user.role === 'admin') {
        loadAdminDashboard();
    } else {
        loadClientDashboard();
    }
}

function loadAdminDashboard() {
    const container = document.getElementById('dashboard-content');
    if (!container) return;
    
    const products = getAllProducts();
    const users = getUsers();
    const orders = getOrders();
    
    const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);
    const pendingOrders = orders.filter(o => o.status === 'pending').length;
    const preparingOrders = orders.filter(o => o.status === 'preparing').length;
    
    container.innerHTML = `
        <div class="stats-grid">
            <div class="stat-card">
                <div class="stat-icon"><i class="fas fa-box"></i></div>
                <div class="stat-value">${products.length}</div>
                <div class="stat-label">Produtos Ativos</div>
            </div>
            <div class="stat-card">
                <div class="stat-icon"><i class="fas fa-users"></i></div>
                <div class="stat-value">${users.length}</div>
                <div class="stat-label">Clientes</div>
            </div>
            <div class="stat-card">
                <div class="stat-icon"><i class="fas fa-shopping-bag"></i></div>
                <div class="stat-value">${orders.length}</div>
                <div class="stat-label">Total de Pedidos</div>
            </div>
            <div class="stat-card">
                <div class="stat-icon"><i class="fas fa-money-bill-wave"></i></div>
                <div class="stat-value">${formatPrice(totalRevenue)}</div>
                <div class="stat-label">Faturamento Total</div>
            </div>
            <div class="stat-card">
                <div class="stat-icon"><i class="fas fa-clock"></i></div>
                <div class="stat-value">${pendingOrders}</div>
                <div class="stat-label">Pedidos Pendentes</div>
            </div>
            <div class="stat-card">
                <div class="stat-icon"><i class="fas fa-utensils"></i></div>
                <div class="stat-value">${preparingOrders}</div>
                <div class="stat-label">Em Preparo</div>
            </div>
        </div>
        
        <div class="admin-section">
            <div class="section-header">
                <h2><i class="fas fa-clipboard-list"></i> Gerenciar Produtos</h2>
                <button class="btn btn-primary" onclick="openProductModal()"><i class="fas fa-plus"></i> Novo Produto</button>
            </div>
            <div class="products-table-container">
                <table class="products-table">
                    <thead>
                        <tr><th>Produto</th><th>Categoria</th><th>Preço</th><th>Estoque</th><th>Status</th><th>Ações</th></tr>
                    </thead>
                    <tbody>
                        ${products.map(p => `
                            <tr>
                                <td>
                                    <strong>${p.name}</strong><br>
                                    <small style="color: #888;">${p.id.slice(-8)}</small>
                                </td>
                                <td>${p.category}</td>
                                <td>${formatPrice(p.price)}</td>
                                <td>${p.stock}</td>
                                <td>${p.active ? '<i class="fas fa-check-circle" style="color: #4CAF50;"></i> Ativo' : '<i class="fas fa-times-circle" style="color: #f44336;"></i> Inativo'}</td>
                                <td>
                                    <button class="btn-small btn-edit" onclick="editProduct('${p.id}')"><i class="fas fa-edit"></i> Editar</button>
                                    <button class="btn-small btn-delete" onclick="deleteProduct('${p.id}')"><i class="fas fa-trash-alt"></i> Excluir</button>
                                </td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        </div>
        
        <div class="admin-section">
            <h2><i class="fas fa-box-open"></i> Pedidos Recentes</h2>
            <div class="orders-list">
                ${orders.slice().reverse().slice(0, 10).map(order => `
                    <div class="order-card">
                        <div class="order-header">
                            <strong>Pedido #${order.id.slice(-8)}</strong>
                            <span class="order-status status-${order.status}">${getStatusText(order.status)}</span>
                        </div>
                        <div class="order-info">
                            <strong>Cliente:</strong> ${order.userName}<br>
                            <strong>Itens:</strong> ${order.items.length}<br>
                            <strong>Subtotal:</strong> ${formatPrice(order.subtotal)}<br>
                            <strong>Entrega:</strong> ${formatPrice(order.deliveryFee)}<br>
                            <strong>Total:</strong> ${formatPrice(order.total)}<br>
                            <strong>Data:</strong> ${formatDate(order.createdAt)}
                        </div>
                        <div class="order-actions" style="margin-top: 16px;">
                            ${order.status === 'pending' ? '<button class="btn-small" onclick="updateOrderStatus(\'' + order.id + '\', \'preparing\')"><i class="fas fa-utensils"></i> Iniciar Preparo</button>' : ''}
                            ${order.status === 'preparing' ? '<button class="btn-small" onclick="updateOrderStatus(\'' + order.id + '\', \'ready\')"><i class="fas fa-check"></i> Marcar como Pronto</button>' : ''}
                            ${order.status === 'ready' ? '<button class="btn-small" onclick="updateOrderStatus(\'' + order.id + '\', \'delivered\')"><i class="fas fa-truck"></i> Confirmar Entrega</button>' : ''}
                            ${order.status === 'pending' ? '<button class="btn-small btn-delete" onclick="updateOrderStatus(\'' + order.id + '\', \'cancelled\')"><i class="fas fa-times"></i> Cancelar</button>' : ''}
                        </div>
                    </div>
                `).join('')}
                ${orders.length === 0 ? '<p style="text-align: center; padding: 40px;">Nenhum pedido registrado ainda.</p>' : ''}
            </div>
        </div>
    `;
}

function loadClientDashboard() {
    const container = document.getElementById('dashboard-content');
    if (!container) return;
    
    const user = getCurrentUser();
    const orders = getOrders().filter(o => o.userId === user.id);
    const activeOrders = orders.filter(o => ['pending', 'preparing', 'ready'].includes(o.status));
    const completedOrders = orders.filter(o => ['delivered'].includes(o.status));
    
    container.innerHTML = `
        <div class="client-welcome" style="margin-bottom: 32px;" id="perfil">
            <h2 style="font-size: 2rem;">Olá, ${user.name}! <i class="fas fa-wave" style="color: var(--primary);"></i></h2>
            <p style="color: #888;">Bem-vindo ao seu espaço personalizado na Cafeteria Premium</p>
        </div>
        
        ${activeOrders.length > 0 ? `
            <div class="admin-section" id="pedidos">
                <h3><i class="fas fa-spinner"></i> Pedidos em Andamento</h3>
                <div class="orders-list">
                    ${activeOrders.map(order => `
                        <div class="order-card">
                            <div class="order-header">
                                <strong>Pedido #${order.id.slice(-8)}</strong>
                                <span class="order-status status-${order.status}">${getStatusText(order.status)}</span>
                            </div>
                            <div class="order-items" style="margin-bottom: 12px;">
                                ${order.items.map(item => `
                                    <div>${item.quantity}x ${item.name} - ${formatPrice(item.price * item.quantity)}</div>
                                `).join('')}
                            </div>
                            <div class="order-tracking">
                                <div class="tracking-steps">
                                    <div class="step ${order.status === 'pending' ? 'active' : 'completed'}"><i class="fas fa-clipboard-list"></i> Pedido Recebido</div>
                                    <div class="step ${order.status === 'preparing' ? 'active' : order.status === 'ready' || order.status === 'delivered' ? 'completed' : ''}"><i class="fas fa-utensils"></i> Em Preparo</div>
                                    <div class="step ${order.status === 'ready' ? 'active' : order.status === 'delivered' ? 'completed' : ''}"><i class="fas fa-check-circle"></i> Pronto</div>
                                    <div class="step ${order.status === 'delivered' ? 'active' : ''}"><i class="fas fa-truck"></i> Entregue</div>
                                </div>
                            </div>
                            <div class="order-total" style="margin-top: 12px; font-weight: 700;">
                                Total: ${formatPrice(order.total)}
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        ` : ''}
        
        <div class="admin-section">
            <h3><i class="fas fa-star" style="color: var(--primary);"></i> Recomendados para Você</h3>
            <div class="products-grid" style="margin-top: 20px;">
                ${getFeaturedProducts().slice(0, 3).map(product => `
                    <div class="product-card">
                        <div class="product-image-container">
                            <img src="${product.image}" alt="${product.name}" class="product-image">
                            ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
                        </div>
                        <div class="product-info">
                            <h3 class="product-title">${product.name}</h3>
                            <p class="product-description">${product.description.substring(0, 80)}...</p>
                            <div class="product-price">${formatPrice(product.price)}</div>
                            <button class="btn btn-primary" style="width: 100%;" onclick="addToCartSafe('${product.id}')">
                                <i class="fas fa-cart-plus"></i> Adicionar ao Carrinho
                            </button>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
        
        <div class="admin-section">
            <h3><i class="fas fa-history"></i> Histórico de Pedidos</h3>
            <div class="orders-list">
                ${completedOrders.slice().reverse().slice(0, 10).map(order => `
                    <div class="order-card">
                        <div class="order-header">
                            <strong>Pedido #${order.id.slice(-8)}</strong>
                            <span class="order-status status-${order.status}">${getStatusText(order.status)}</span>
                        </div>
                        <div class="order-items">
                            ${order.items.map(item => `
                                <div>${item.quantity}x ${item.name} - ${formatPrice(item.price * item.quantity)}</div>
                            `).join('')}
                        </div>
                        <div class="order-total">Total: ${formatPrice(order.total)}</div>
                        <div class="order-date" style="color: #888; font-size: 0.75rem; margin-top: 8px;">
                            ${formatDate(order.createdAt)}
                        </div>
                    </div>
                `).join('')}
                ${completedOrders.length === 0 ? '<p style="text-align: center; padding: 40px;">Você ainda não fez nenhum pedido.</p>' : ''}
            </div>
        </div>
    `;
}



function renderProducts(products = null, category = null) {
    const container = document.getElementById('products-container');
    if (!container) return;
    
    let productsToRender = products || getAllProducts();
    
    if (category && category !== 'todos') {
        productsToRender = productsToRender.filter(p => p.category === category);
    }
    
    if (productsToRender.length === 0) {
        container.innerHTML = `
            <div style="text-align: center; padding: 60px;">
                <i class="fas fa-search" style="font-size: 3rem; color: #888;"></i>
                <p style="color: #666; margin-top: 16px;">Nenhum produto encontrado nesta categoria.</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = productsToRender.map(product => `
        <div class="product-card" data-product-id="${product.id}">
            <div class="product-image-container">
                <img src="${product.image}" alt="${product.name}" class="product-image">
                ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
            </div>
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <p class="product-description">${product.description.substring(0, 100)}${product.description.length > 100 ? '...' : ''}</p>
                <div class="product-price">${formatPrice(product.price)}</div>
                <button class="btn btn-primary add-to-cart-btn" data-product-id="${product.id}" style="width: 100%;">
                    <i class="fas fa-cart-plus"></i> Adicionar ao Carrinho
                </button>
            </div>
        </div>
    `).join('');
    
    document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const productId = btn.dataset.productId;
            addToCartSafe(productId);
        });
    });
}

function setupCategoryTabs() {
    const tabs = document.querySelectorAll('.category-tab');
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const category = tab.dataset.category;
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            renderProducts(null, category);
            
            const menuSection = document.querySelector('.menu-section');
            if (menuSection) {
                menuSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
}



function openCart() {
    document.getElementById('cart-sidebar')?.classList.add('open');
    document.getElementById('cart-overlay')?.classList.add('open');
}

function closeCart() {
    document.getElementById('cart-sidebar')?.classList.remove('open');
    document.getElementById('cart-overlay')?.classList.remove('open');
}

function updateOrderStatus(orderId, status) {
    if (!isAdmin()) return;
    
    const orders = getOrders();
    const order = orders.find(o => o.id === orderId);
    if (order) {
        order.status = status;
        saveOrders(orders);
        showToast(`Pedido #${orderId.slice(-8)} atualizado para ${getStatusText(status)}`, 'success');
        loadAdminDashboard();
    }
}

function editProduct(id) {
    const product = getProductById(id);
    if (!product) return;

    const name = prompt('Nome do produto:', product.name);
    if (name === null) return;

    const priceInput = prompt('Preço (R$):', product.price);
    if (priceInput === null) return;
    const price = parseFloat(priceInput.replace(',', '.'));
    if (isNaN(price) || price <= 0) {
        showToast('Preço inválido', 'error');
        return;
    }

    const stockInput = prompt('Estoque:', product.stock);
    if (stockInput === null) return;
    const stock = parseInt(stockInput);
    if (isNaN(stock) || stock < 0) {
        showToast('Estoque deve ser um número inteiro não negativo', 'error');
        return;
    }

    const category = prompt(`Categoria (${CONFIG.VALID_CATEGORIES.join(', ')}):`, product.category);
    if (category === null) return;
    if (!CONFIG.VALID_CATEGORIES.includes(category)) {
        showToast('Categoria inválida', 'error');
        return;
    }

    updateProduct(id, { name, price, stock, category });
    if (window.location.pathname.includes('dashboard.html')) {
        loadAdminDashboard();
    } else {
        renderProducts();
    }
}

function openProductModal() {
    const name = prompt('Nome do produto:');
    if (name === null || name.trim().length < 2) {
        showToast('Nome inválido', 'error');
        return;
    }

    const priceInput = prompt('Preço (R$):');
    if (priceInput === null) return;
    const price = parseFloat(priceInput.replace(',', '.'));
    if (isNaN(price) || price <= 0) {
        showToast('Preço inválido', 'error');
        return;
    }

    const category = prompt(`Categoria (${CONFIG.VALID_CATEGORIES.join(', ')}):`, 'cafes');
    if (category === null) return;
    if (!CONFIG.VALID_CATEGORIES.includes(category)) {
        showToast('Categoria inválida', 'error');
        return;
    }

    const description = prompt('Descrição do produto:');
    if (description === null) return;
    if (description.trim().length < 3) {
        showToast('Descrição muito curta', 'error');
        return;
    }

    const stockInput = prompt('Estoque inicial:');
    if (stockInput === null) return;
    const stock = parseInt(stockInput);
    if (isNaN(stock) || stock < 0) {
        showToast('Estoque deve ser um número inteiro não negativo', 'error');
        return;
    }

    createProduct({
        name: name.trim(),
        price,
        category,
        description: description.trim(),
        stock,
        image: 'https://plus.unsplash.com/premium_photo-1668970851336-6c81cc888ba7?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        featured: false,
        active: true
    });
    
    if (window.location.pathname.includes('dashboard.html')) {
        loadAdminDashboard();
    } else {
        renderProducts();
    }
}

function addToCartSafe(productId) {
    if (!isLoggedIn()) {
        showToast('Faça login para adicionar itens ao carrinho', 'warning');
        setTimeout(() => window.location.href = 'login.html', 1500);
        return false;
    }
    
    const product = getProductById(productId);
    if (!product) {
        showToast('Produto não encontrado', 'error');
        return false;
    }
    
    if (product.stock <= 0) {
        showToast('Produto sem estoque disponível', 'warning');
        return false;
    }
    
    return addToCart(product, 1);
}



function updateNavigationMenu() {
    const user = getCurrentUser();
    const navLinks = document.querySelector('.nav-links');
    const headerActions = document.querySelector('.header-actions');
    
    if (!navLinks || !headerActions) return;
    
    if (user) {
        const isDashboard = window.location.pathname.includes('dashboard.html');
        const isIndex = !window.location.pathname.includes('dashboard.html') && 
                       !window.location.pathname.includes('login.html') && 
                       !window.location.pathname.includes('register.html');
        
        navLinks.innerHTML = `
            <li><a href="index.html" class="${isIndex ? 'active' : ''}"><i class="fas fa-home"></i> Início</a></li>
            <li><a href="dashboard.html" class="${isDashboard ? 'active' : ''}"><i class="fas fa-user"></i> Meu Painel</a></li>
            <li><a href="index.html#cardapio"><i class="fas fa-mug-hot"></i> Cardápio</a></li>
            <li><a href="#" onclick="logout()"><i class="fas fa-sign-out-alt"></i> Sair</a></li>
        `;
        
        headerActions.innerHTML = `
            <button class="cart-icon-btn" onclick="openCart()">
                <i class="fas fa-shopping-cart"></i>
                <span class="cart-count">0</span>
            </button>
            <span class="user-badge" style="display: flex; align-items: center; gap: 8px; color: #666;">
                <img src="${user.avatar}" alt="${user.name}" style="width: 32px; height: 32px; border-radius: 50%; border: 2px solid var(--primary);">
                <span style="font-size: 0.85rem;">${user.name}</span>
            </span>
        `;
    } else {
        const isIndex = !window.location.pathname.includes('dashboard.html') && 
                       !window.location.pathname.includes('login.html') && 
                       !window.location.pathname.includes('register.html');
        
        navLinks.innerHTML = `
            <li><a href="index.html" class="${isIndex ? 'active' : ''}">Início</a></li>
            <li><a href="index.html#cardapio">Cardápio</a></li>
            <li><a href="index.html#sobre">Sobre</a></li>
            <li><a href="index.html#contato">Contato</a></li>
        `;
        
        headerActions.innerHTML = `
            <button class="cart-icon-btn" onclick="openCart()">
                <i class="fas fa-shopping-cart"></i>
                <span class="cart-count">0</span>
            </button>
            <a href="login.html" class="btn btn-outline">Entrar</a>
            <a href="register.html" class="btn btn-primary">Cadastrar</a>
        `;
    }
    
    if (window.cart) {
        updateCartUI();
    }
}



document.addEventListener('DOMContentLoaded', () => {
    // Iniciar banco de dados
    initDatabase();
    
    // Carregar carrinho
    loadCart();
    
    // Atualizar menu
    updateNavigationMenu();
    
    // Renderizar produtos se estiver na página inicial
    if (document.getElementById('products-container')) {
        renderProducts();
        setupCategoryTabs();
    }
    
    // Carregar dashboard se estiver na página de dashboard
    if (document.getElementById('dashboard-content')) {
        loadDashboard();
    }
    
    
    const header = document.querySelector('.header');
    if (header) {
        window.addEventListener('scroll', () => {
            header.classList.toggle('scrolled', window.scrollY > 50);
        });
    }
    
    
    const menuToggle = document.querySelector('.menu-toggle');
    const sidebar = document.querySelector('.dashboard-sidebar');
    if (menuToggle && sidebar) {
        menuToggle.addEventListener('click', () => {
            sidebar.classList.toggle('open');
        });
    }
});