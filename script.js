const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
const year = document.getElementById('year');
const cartList = document.getElementById('cartList');
const cartTotalValue = document.getElementById('cartTotalValue');
const cartEmptyMessage = document.querySelector('.cart-empty');
const packageItems = document.querySelectorAll('.package-item');

if (year) {
  year.textContent = new Date().getFullYear();
}

if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
    });
  });
}

const cart = [];

function formatCurrency(value) {
  return `${new Intl.NumberFormat('uz-UZ').format(value)} so'm`;
}

function renderCart() {
  if (!cartList || !cartTotalValue) {
    return;
  }

  if (!cart.length) {
    cartList.innerHTML = '';
    if (cartEmptyMessage) {
      cartEmptyMessage.style.display = 'block';
    }
    cartTotalValue.textContent = '0 so\'m';
    return;
  }

  if (cartEmptyMessage) {
    cartEmptyMessage.style.display = 'none';
  }

  cartList.innerHTML = cart
    .map((item) => `
      <li>
        <span>${item.name} × ${item.quantity}</span>
        <strong>${formatCurrency(item.price * item.quantity)}</strong>
      </li>
    `)
    .join('');

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  cartTotalValue.textContent = formatCurrency(total);
}

packageItems.forEach((button) => {
  button.addEventListener('click', () => {
    const name = button.dataset.name;
    const price = Number(button.dataset.price || 0);
    const existingItem = cart.find((item) => item.name === name);

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.push({ name, price, quantity: 1 });
    }

    button.classList.add('active');
    renderCart();
  });
});

const contactForm = document.querySelector('.contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    alert('Rahmat! Siz bilan tez orada bog\'lanamiz.');
  });
}

renderCart();
