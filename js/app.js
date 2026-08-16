// Simple Coffee Shop Application JavaScript

const MENU_ITEMS = [
  {
    id: 1,
    title: 'Artisan Rosetta Latte',
    category: 'hot',
    price: 320,
    image: 'images/hero.png',
    desc: 'Double shot espresso with silky micro-foam milk art.'
  },
  {
    id: 2,
    title: 'Salted Caramel Cold Brew',
    category: 'cold',
    price: 380,
    image: 'images/iced_specialty.png',
    desc: '18-hour slow steeped cold brew topped with salted caramel cream.'
  },
  {
    id: 3,
    title: 'Bandarban Pour-Over',
    category: 'hot',
    price: 420,
    image: 'images/about.png',
    desc: 'Single-origin hill tract beans with floral and honey notes.'
  },
  {
    id: 4,
    title: 'French Butter Croissant',
    category: 'pastry',
    price: 240,
    image: 'images/pastry.png',
    desc: 'Flaky golden pastry baked fresh every morning.'
  }
];

let cart = [];

// DOM Elements
const menuGrid = document.getElementById('menu-grid');
const filterBtns = document.querySelectorAll('.filter-btn');
const cartBtn = document.getElementById('cart-btn');
const cartCount = document.getElementById('cart-count');
const cartModal = document.getElementById('cart-modal');
const closeCartBtn = document.getElementById('close-cart');
const cartItemsContainer = document.getElementById('cart-items');
const cartTotalPrice = document.getElementById('cart-total-price');
const checkoutBtn = document.getElementById('checkout-btn');
const contactForm = document.getElementById('contact-form');

// Render Menu Cards
function renderMenu(category = 'all') {
  if (!menuGrid) return;
  menuGrid.innerHTML = '';

  const filtered = category === 'all' 
    ? MENU_ITEMS 
    : MENU_ITEMS.filter(item => item.category === category);

  filtered.forEach(item => {
    const card = document.createElement('div');
    card.className = 'menu-card';
    card.innerHTML = `
      <img src="${item.image}" alt="${item.title}">
      <div class="menu-card-body">
        <h3 class="menu-card-title">${item.title}</h3>
        <p class="menu-card-desc">${item.desc}</p>
        <div class="menu-card-footer">
          <span class="menu-card-price">৳${item.price}</span>
          <button class="btn" onclick="addToCart(${item.id})">+ Add</button>
        </div>
      </div>
    `;
    menuGrid.appendChild(card);
  });
}

// Category Filter Click Handler
filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderMenu(btn.dataset.category);
  });
});

// Add Item to Cart
function addToCart(id) {
  const item = MENU_ITEMS.find(i => i.id === id);
  if (!item) return;

  const existing = cart.find(c => c.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...item, qty: 1 });
  }

  updateCartUI();
  alert(`Added ${item.title} to your cart!`);
}

// Remove / Change Quantity
function updateQty(id, change) {
  const item = cart.find(c => c.id === id);
  if (!item) return;

  item.qty += change;
  if (item.qty <= 0) {
    cart = cart.filter(c => c.id !== id);
  }
  updateCartUI();
}

// Update Cart Badge and Modal UI
function updateCartUI() {
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

  cartCount.textContent = totalItems;
  cartTotalPrice.textContent = `৳${totalPrice}`;

  cartItemsContainer.innerHTML = cart.length === 0 
    ? '<p style="text-align:center; color:#888;">Your cart is empty.</p>'
    : '';

  cart.forEach(item => {
    const el = document.createElement('div');
    el.className = 'cart-item';
    el.innerHTML = `
      <div class="cart-item-info">
        <h4>${item.title}</h4>
        <p>৳${item.price} x ${item.qty}</p>
      </div>
      <div>
        <button class="cart-qty-btn" onclick="updateQty(${item.id}, -1)">-</button>
        <span style="margin: 0 6px;">${item.qty}</span>
        <button class="cart-qty-btn" onclick="updateQty(${item.id}, 1)">+</button>
      </div>
    `;
    cartItemsContainer.appendChild(el);
  });
}

// Open / Close Cart Modal
cartBtn.addEventListener('click', () => cartModal.classList.add('open'));
closeCartBtn.addEventListener('click', () => cartModal.classList.remove('open'));
cartModal.addEventListener('click', (e) => {
  if (e.target === cartModal) cartModal.classList.remove('open');
});

// Checkout Action
checkoutBtn.addEventListener('click', () => {
  if (cart.length === 0) {
    alert('Your cart is empty!');
    return;
  }
  const total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  alert(`Thank you for your order! Total: ৳${total}. We will deliver shortly.`);
  cart = [];
  updateCartUI();
  cartModal.classList.remove('open');
});

// Contact Form Handler
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Thank you! Your booking request has been received.');
    contactForm.reset();
  });
}

// Initialize Application
renderMenu();
