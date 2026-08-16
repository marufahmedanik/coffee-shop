// Coffee Shop Application - Menu Items with Dedicated Product Images

const MENU_ITEMS = [
  // --- BAKERY ---
  {
    id: 1,
    title: 'Almond Croissant',
    category: 'bakery',
    price: 410,
    oldPrice: 455,
    image: 'images/almond_croissant.jpg',
    desc: 'Croissant with inside almond & topping lots of almond nuts.'
  },
  {
    id: 2,
    title: 'Custard Croissant',
    category: 'bakery',
    price: 365,
    oldPrice: 405,
    image: 'images/pastry.png',
    desc: '1:1 - Creamy & delicious pastry, decorated with powdered sugar.'
  },
  {
    id: 3,
    title: 'Pain Au Chocolat',
    category: 'bakery',
    price: 311,
    oldPrice: 345,
    image: 'images/pain_au_chocolat.jpg',
    desc: '1:1 - Buttery, flaky pastry filled with rich & melted chocolate.'
  },
  {
    id: 4,
    title: 'Mini Focaccia Pizza',
    category: 'bakery',
    price: 376,
    oldPrice: 405,
    image: 'images/pastry.png',
    desc: 'Full of cheesy taste and spices.'
  },

  // --- CAKE ---
  {
    id: 5,
    title: 'Chocolate Velvet Noir Mousse',
    category: 'cake',
    price: 522,
    oldPrice: 580,
    image: 'images/about.png',
    desc: 'Full of rich dark chocolate mousse.'
  },
  {
    id: 6,
    title: 'Molten Chocolate Cake',
    category: 'cake',
    price: 437,
    oldPrice: 485,
    image: 'images/molten_chocolate_cake.jpg',
    desc: '1:1 - Prepared with rich chocolate batter, molten center, served warm.'
  },
  {
    id: 7,
    title: 'Velvety Chocolate Slice',
    category: 'cake',
    price: 256,
    oldPrice: 285,
    image: 'images/about.png',
    desc: 'Layer cake made with full of chocolate.'
  },

  // --- DESSERTS ---
  {
    id: 8,
    title: 'Dubai Chocolate Brownie',
    category: 'desserts',
    price: 315,
    oldPrice: 350,
    image: 'images/dubai_brownie.jpg',
    desc: 'A rich, fudgy chocolate brownie infused with coffee notes.'
  },
  {
    id: 9,
    title: 'Brownie',
    category: 'desserts',
    price: 158,
    oldPrice: 175,
    image: 'images/dubai_brownie.jpg',
    desc: '1 pc - Prepared with premium dark chocolate & butter.'
  },
  {
    id: 10,
    title: 'Banana Bread',
    category: 'desserts',
    price: 140,
    oldPrice: 155,
    image: 'images/pastry.png',
    desc: '1:1 - Sweet bread prepared with fresh bananas.'
  },
  {
    id: 11,
    title: 'Wholesome Muffin',
    category: 'desserts',
    price: 149,
    oldPrice: 165,
    image: 'images/pastry.png',
    desc: '1 pc - Nutritious & filling muffin with healthy ingredients.'
  },
  {
    id: 12,
    title: 'Cinnamon Roll With Cream Cheese',
    category: 'desserts',
    price: 238,
    oldPrice: 275,
    image: 'images/cinnamon_roll.jpg',
    desc: '1:1 - Soft cinnamon dough, brown sugar swirl & cream cheese frosting.'
  },

  // --- ICED DRINKS ---
  {
    id: 13,
    title: 'Iced Salted Caramel Latte',
    category: 'iced',
    price: 513,
    oldPrice: 570,
    image: 'images/iced_salted_caramel_latte.jpg',
    desc: 'Prepared with espresso, milk, ice & savory salted caramel.'
  },
  {
    id: 14,
    title: 'Iced Vanilla Latte',
    category: 'iced',
    price: 495,
    oldPrice: 550,
    image: 'images/iced_specialty.png',
    desc: 'Prepared with espresso, milk, ice & classic vanilla flavour.'
  },
  {
    id: 15,
    title: 'Iced Hazelnut Latte',
    category: 'iced',
    price: 495,
    oldPrice: 550,
    image: 'images/iced_specialty.png',
    desc: 'Prepared with espresso, milk, ice & classic hazelnut flavour.'
  },
  {
    id: 16,
    title: 'Iced Caramel Latte',
    category: 'iced',
    price: 495,
    oldPrice: 550,
    image: 'images/iced_specialty.png',
    desc: 'Prepared with espresso, milk, ice & classic caramel flavour.'
  },
  {
    id: 17,
    title: 'Iced Butter Scotch Latte',
    category: 'iced',
    price: 513,
    oldPrice: 570,
    image: 'images/iced_specialty.png',
    desc: 'Prepared with espresso, milk, ice & sweet butterscotch flavour.'
  },
  {
    id: 18,
    title: 'Iced Biscoff Latte',
    category: 'iced',
    price: 603,
    oldPrice: 670,
    image: 'images/iced_specialty.png',
    desc: 'Prepared with biscoff sauce, espresso, milk & ice.'
  },
  {
    id: 19,
    title: 'Iced Dark Chocolate',
    category: 'iced',
    price: 441,
    oldPrice: 490,
    image: 'images/iced_specialty.png',
    desc: 'Prepared with rich dark chocolate, milk & ice.'
  },
  {
    id: 20,
    title: 'Iced Dark Mocha',
    category: 'iced',
    price: 495,
    oldPrice: 550,
    image: 'images/iced_specialty.png',
    desc: 'Prepared with rich dark chocolate, espresso, milk & ice.'
  },
  {
    id: 21,
    title: 'Iced White Mocha',
    category: 'iced',
    price: 495,
    oldPrice: 550,
    image: 'images/iced_specialty.png',
    desc: 'Prepared with white chocolate, espresso, milk & ice.'
  },
  {
    id: 22,
    title: 'Iced Spanish Latte',
    category: 'iced',
    price: 414,
    oldPrice: 460,
    image: 'images/iced_specialty.png',
    desc: 'Prepared with espresso, condensed milk, regular milk & ice.'
  },
  {
    id: 23,
    title: 'Iced Americano',
    category: 'iced',
    price: 275,
    oldPrice: 305,
    image: 'images/iced_specialty.png',
    desc: 'Prepared with bold espresso shot & cold water, refreshing.'
  },
  {
    id: 24,
    title: 'Iced Latte',
    category: 'iced',
    price: 387,
    oldPrice: 430,
    image: 'images/iced_specialty.png',
    desc: 'Prepared with smooth espresso, chilled milk & ice.'
  },
  {
    id: 25,
    title: 'Iced Flat White',
    category: 'iced',
    price: 387,
    oldPrice: 430,
    image: 'images/iced_specialty.png',
    desc: 'Prepared with smooth espresso, chilled milk & ice.'
  },
  {
    id: 26,
    title: 'Iced Cappuccino',
    category: 'iced',
    price: 387,
    oldPrice: 430,
    image: 'images/iced_specialty.png',
    desc: 'Prepared with espresso, cold milk & foamed milk.'
  },

  // --- ESPRESSO DRINKS ---
  {
    id: 27,
    title: 'Nutella Latte',
    category: 'espresso',
    price: 459,
    oldPrice: 510,
    image: 'images/hero.png',
    desc: 'Premium Nutella chocolate with espresso & whole steamed milk.'
  },
  {
    id: 28,
    title: 'Americano',
    category: 'espresso',
    price: 234,
    oldPrice: 260,
    image: 'images/hero.png',
    desc: 'Prepared with espresso & hot water.'
  },
  {
    id: 29,
    title: 'Cappuccino',
    category: 'espresso',
    price: 297,
    oldPrice: 330,
    image: 'images/hero.png',
    desc: 'Creamy & foamy cappuccino prepared with coffee beans.'
  },
  {
    id: 30,
    title: 'Latte',
    category: 'espresso',
    price: 297,
    oldPrice: 330,
    image: 'images/hero.png',
    desc: 'Smooth & velvety espresso blended with steamed milk.'
  },
  {
    id: 31,
    title: 'Flat White',
    category: 'espresso',
    price: 297,
    oldPrice: 330,
    image: 'images/hero.png',
    desc: 'Espresso shot with steamed milk.'
  },
  {
    id: 32,
    title: 'Salted Caramel Latte',
    category: 'espresso',
    price: 414,
    oldPrice: 460,
    image: 'images/hero.png',
    desc: 'Espresso shot with steamed milk & caramel syrup.'
  },
  {
    id: 33,
    title: 'Vanilla Latte',
    category: 'espresso',
    price: 369,
    oldPrice: 410,
    image: 'images/hero.png',
    desc: 'Espresso shot with steamed milk & vanilla syrup.'
  },
  {
    id: 34,
    title: 'Spanish Latte',
    category: 'espresso',
    price: 324,
    oldPrice: 360,
    image: 'images/hero.png',
    desc: 'Espresso with whole milk & sweet condensed milk.'
  },
  {
    id: 35,
    title: 'Dark Mocha',
    category: 'espresso',
    price: 414,
    oldPrice: 460,
    image: 'images/hero.png',
    desc: 'Premium dark chocolate with espresso & whole steamed milk.'
  },
  {
    id: 36,
    title: 'White Mocha',
    category: 'espresso',
    price: 414,
    oldPrice: 460,
    image: 'images/hero.png',
    desc: 'Premium white chocolate with espresso & whole steamed milk.'
  },
  {
    id: 37,
    title: 'Hazelnut Latte',
    category: 'espresso',
    price: 369,
    oldPrice: 410,
    image: 'images/hero.png',
    desc: 'Espresso shot with steamed milk & hazelnut syrup.'
  },
  {
    id: 38,
    title: 'Sparkling Iced Americano',
    category: 'espresso',
    price: 288,
    oldPrice: 320,
    image: 'images/hero.png',
    desc: 'Espresso based drink with sparkling water & ice.'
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
