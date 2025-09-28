'use strict';

// Cart functionality
class Cart {
  constructor() {
    this.items = JSON.parse(localStorage.getItem('cart')) || [];
    this.updateCartDisplay();
  }

  addItem(product) {
    const existingItem = this.items.find(item => item.id === product.id);
    
    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      this.items.push({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        quantity: 1
      });
    }
    
    this.saveCart();
    this.updateCartDisplay();
    this.showAddToCartNotification(product.name);
    
    // Debug log
    console.log('Cart items:', this.items);
    console.log('Total items:', this.getTotalItems());
    console.log('Total price:', this.getTotalPrice());
  }

  removeItem(productId) {
    this.items = this.items.filter(item => item.id !== productId);
    this.saveCart();
    this.updateCartDisplay();
  }

  updateQuantity(productId, quantity) {
    const item = this.items.find(item => item.id === productId);
    if (item) {
      if (quantity <= 0) {
        this.removeItem(productId);
      } else {
        item.quantity = quantity;
        this.saveCart();
        this.updateCartDisplay();
      }
    }
  }

  getTotalItems() {
    const total = this.items.reduce((total, item) => total + item.quantity, 0);
    console.log('getTotalItems calculation:', this.items, 'total:', total);
    return total;
  }

  getTotalPrice() {
    return this.items.reduce((total, item) => total + (item.price * item.quantity), 0);
  }

  clearCart() {
    this.items = [];
    this.saveCart();
    this.updateCartDisplay();
  }

  // Debug function to check cart state
  debugCart() {
    console.log('=== CART DEBUG ===');
    console.log('Items:', this.items);
    console.log('Total items:', this.getTotalItems());
    console.log('Total price:', this.getTotalPrice());
    console.log('LocalStorage:', localStorage.getItem('cart'));
    console.log('==================');
  }

  saveCart() {
    localStorage.setItem('cart', JSON.stringify(this.items));
  }

  updateCartDisplay() {
    const totalItems = this.getTotalItems();
    console.log('updateCartDisplay called, totalItems:', totalItems);
    
    const cartCount = document.querySelector('.cart-count');
    const checkoutBtnHeader = document.getElementById('checkout-btn-header');
    
    if (cartCount) {
      cartCount.textContent = totalItems;
      cartCount.style.display = totalItems > 0 ? 'block' : 'none';
      console.log('Updated cart count to:', cartCount.textContent);
    }
    
    // Show/hide checkout button based on cart items
    if (checkoutBtnHeader) {
      if (totalItems > 0) {
        checkoutBtnHeader.style.display = 'block';
      } else {
        checkoutBtnHeader.style.display = 'none';
      }
    }
  }


  showAddToCartNotification(productName) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'cart-notification';
    notification.innerHTML = `
      <div class="notification-content">
        <ion-icon name="checkmark-circle" class="success-icon"></ion-icon>
        <span>${productName} added to cart!</span>
      </div>
    `;
    
    // Add styles
    notification.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      background: #4CAF50;
      color: white;
      padding: 15px 20px;
      border-radius: 8px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
      z-index: 10000;
      transform: translateX(100%);
      transition: transform 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
      notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after 3 seconds
    setTimeout(() => {
      notification.style.transform = 'translateX(100%)';
      setTimeout(() => {
        document.body.removeChild(notification);
      }, 300);
    }, 3000);
  }
}

// Initialize cart
const cart = new Cart();

// Force update cart display on page load
document.addEventListener('DOMContentLoaded', function() {
  cart.updateCartDisplay();
});

// modal variables
const modal = document.querySelector('[data-modal]');
const modalCloseBtn = document.querySelector('[data-modal-close]');
const modalCloseOverlay = document.querySelector('[data-modal-overlay]');

// modal function
const modalCloseFunc = function () { modal.classList.add('closed') }

// modal eventListener
if (modalCloseOverlay) {
  modalCloseOverlay.addEventListener('click', modalCloseFunc);
}
if (modalCloseBtn) {
  modalCloseBtn.addEventListener('click', modalCloseFunc);
}





// notification toast variables
const notificationToast = document.querySelector('[data-toast]');
const toastCloseBtn = document.querySelector('[data-toast-close]');

// notification toast eventListener
if (toastCloseBtn && notificationToast) {
  toastCloseBtn.addEventListener('click', function () {
    notificationToast.classList.add('closed');
  });
}





// mobile menu variables
const mobileMenuOpenBtn = document.querySelectorAll('[data-mobile-menu-open-btn]');
const mobileMenu = document.querySelectorAll('[data-mobile-menu]');
const mobileMenuCloseBtn = document.querySelectorAll('[data-mobile-menu-close-btn]');
const overlay = document.querySelector('[data-overlay]');

for (let i = 0; i < mobileMenuOpenBtn.length; i++) {

  // mobile menu function
  const mobileMenuCloseFunc = function () {
    mobileMenu[i].classList.remove('active');
    overlay.classList.remove('active');
  }

  mobileMenuOpenBtn[i].addEventListener('click', function () {
    mobileMenu[i].classList.add('active');
    overlay.classList.add('active');
  });

  mobileMenuCloseBtn[i].addEventListener('click', mobileMenuCloseFunc);
  overlay.addEventListener('click', mobileMenuCloseFunc);

}





// accordion variables
const accordionBtn = document.querySelectorAll('[data-accordion-btn]');
const accordion = document.querySelectorAll('[data-accordion]');

for (let i = 0; i < accordionBtn.length; i++) {

  accordionBtn[i].addEventListener('click', function () {

    const clickedBtn = this.nextElementSibling.classList.contains('active');

    for (let i = 0; i < accordion.length; i++) {

      if (clickedBtn) break;

      if (accordion[i].classList.contains('active')) {

        accordion[i].classList.remove('active');
        accordionBtn[i].classList.remove('active');

      }

    }

    this.nextElementSibling.classList.toggle('active');
    this.classList.toggle('active');

  });

}

// Add to cart functionality
document.addEventListener('DOMContentLoaded', function() {
  // Add event listeners to all add to cart buttons
  const addToCartButtons = document.querySelectorAll('.add-cart-btn');
  
  addToCartButtons.forEach(button => {
    button.addEventListener('click', function(e) {
      e.preventDefault();
      
      // Find the product container (showcase or product box)
      const productContainer = this.closest('.showcase') || this.closest('.product-box');
      
      if (productContainer) {
        // Extract product information
        const productName = productContainer.querySelector('.showcase-title, .product-name')?.textContent?.trim() || 'Product';
        const priceElement = productContainer.querySelector('.price');
        const price = priceElement ? parseFloat(priceElement.textContent.replace('$', '')) : 0;
        const imageElement = productContainer.querySelector('.product-img');
        const image = imageElement ? imageElement.src : '';
        
        // Generate unique ID based on product name and price
        const productId = productName.toLowerCase().replace(/\s+/g, '-') + '-' + price;
        
        // Create product object
        const product = {
          id: productId,
          name: productName,
          price: price,
          image: image
        };
        
        console.log('Adding product to cart:', product);
        
        // Add to cart
        cart.addItem(product);
      }
    });
  });

  // Add event listeners to bag-add-outline buttons (the shopping bag icons)
  const bagButtons = document.querySelectorAll('.btn-action');
  
  bagButtons.forEach(button => {
    const icon = button.querySelector('ion-icon');
    if (icon && icon.getAttribute('name') === 'bag-add-outline') {
      button.addEventListener('click', function(e) {
        e.preventDefault();
        
        // Find the product container
        const productContainer = this.closest('.showcase') || this.closest('.product-box');
        
        if (productContainer) {
          // Extract product information
          const productName = productContainer.querySelector('.showcase-title, .product-name')?.textContent?.trim() || 'Product';
          const priceElement = productContainer.querySelector('.price');
          const price = priceElement ? parseFloat(priceElement.textContent.replace('$', '')) : 0;
          const imageElement = productContainer.querySelector('.product-img');
          const image = imageElement ? imageElement.src : '';
          
          // Generate unique ID based on product name and price
          const productId = productName.toLowerCase().replace(/\s+/g, '-') + '-' + price;
          
          // Create product object
          const product = {
            id: productId,
            name: productName,
            price: price,
            image: image
          };
          
          console.log('Adding product to cart (bag button):', product);
          
          // Add to cart
          cart.addItem(product);
        }
      });
    }
  });

  // Header checkout button functionality
  const checkoutBtnHeader = document.getElementById('checkout-btn-header');

  // Checkout button click handler
  if (checkoutBtnHeader) {
    checkoutBtnHeader.addEventListener('click', function() {
      if (cart.items.length === 0) {
        alert('Your cart is empty!');
        return;
      }
      // Redirect to checkout page
      window.location.href = 'checkout.html';
    });
  }

  // Debug cart function (available in console)
  window.debugCart = function() {
    cart.debugCart();
  };
});