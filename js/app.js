// Coffee Shop Application - Short & Concise Menu Catalog

const MENU_ITEMS = [
  // --- BAKERY ---
  {
    id: 1,
    title: 'Almond Croissant',
    category: 'bakery',
    price: 410,
    oldPrice: 455,
    image: 'images/almond_croissant.jpg',
    desc: 'Croissant filled with inside almond & topped with sliced almonds.'
  },
  {
    id: 2,
    title: 'Pain Au Chocolat',
    category: 'bakery',
    price: 311,
    oldPrice: 345,
    image: 'images/pain_au_chocolat.jpg',
    desc: 'Flaky pastry filled with rich & melted chocolate.'
  },
  {
    id: 3,
    title: 'Custard Croissant',
    category: 'bakery',
    price: 365,
    oldPrice: 405,
    image: 'images/pastry.png',
    desc: 'Creamy pastry decorated with powdered sugar.'
  },

  // --- CAKE ---
  {
    id: 4,
    title: 'Molten Chocolate Cake',
    category: 'cake',
    price: 437,
    oldPrice: 485,
    image: 'images/molten_chocolate_cake.jpg',
    desc: 'Rich chocolate batter with a warm molten lava center.'
  },
  {
    id: 5,
    title: 'Chocolate Velvet Noir Mousse',
    category: 'cake',
    price: 522,
    oldPrice: 580,
    image: 'images/about.png',
    desc: 'Full of rich dark velvet chocolate mousse.'
  },

  // --- DESSERTS ---
  {
    id: 6,
    title: 'Dubai Chocolate Brownie',
    category: 'desserts',
    price: 315,
    oldPrice: 350,
    image: 'images/dubai_brownie.jpg',
    desc: 'Fudgy brownie infused with coffee & pistachio knafeh cream.'
  },
  {
    id: 7,
    title: 'Cinnamon Roll With Cream Cheese',
    category: 'desserts',
    price: 238,
    oldPrice: 275,
    image: 'images/cinnamon_roll.jpg',
    desc: 'Soft cinnamon spiral roll topped with rich cream cheese frosting.'
  },

  // --- ICED DRINKS ---
  {
    id: 8,
    title: 'Iced Salted Caramel Latte',
    category: 'iced',
    price: 513,
    oldPrice: 570,
    image: 'images/iced_salted_caramel_latte.jpg',
    desc: 'Espresso, chilled milk, ice & savory salted caramel.'
  },
  {
    id: 9,
    title: 'Iced Biscoff Latte',
    category: 'iced',
    price: 603,
    oldPrice: 670,
    image: 'images/iced_specialty.png',
    desc: 'Prepared with biscoff cookie sauce, espresso, milk & ice.'
  },
  {
    id: 10,
    title: 'Iced Spanish Latte',
    category: 'iced',
    price: 414,
    oldPrice: 460,
    image: 'images/iced_specialty.png',
    desc: 'Espresso with sweet condensed milk, regular milk & ice.'
  },

  // --- ESPRESSO DRINKS ---
  {
    id: 11,
    title: 'Nutella Latte',
    category: 'espresso',
    price: 459,
    oldPrice: 510,
    image: 'images/hero.png',
    desc: 'Premium Nutella chocolate with espresso & steamed milk.'
  },
  {
    id: 12,
    title: 'Cappuccino',
    category: 'espresso',
    price: 297,
    oldPrice: 330,
    image: 'images/hero.png',
    desc: 'Creamy & foamy cappuccino prepared with fresh roasted beans.'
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

// Render Short & Concise Menu Cards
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
      <img src="${item.image}" alt="${item.title}" loading="lazy">
      <div class="menu-card-body">
        <h3 class="menu-card-title">${item.title}</h3>
        <p class="menu-card-desc">${item.desc}</p>
        <div class="menu-card-footer">
          <div class="menu-card-price">
            <span>৳${item.price}</span>
            ${item.oldPrice ? `<small style="text-decoration: line-through; color: #aaa; margin-left: 6px;">৳${item.oldPrice}</small>` : ''}
          </div>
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
