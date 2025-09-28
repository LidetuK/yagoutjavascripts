'use strict';

// Checkout functionality
class Checkout {
  constructor() {
    this.cart = JSON.parse(localStorage.getItem('cart')) || [];
    this.shippingCost = 0;
    this.taxRate = 0.08; // 8% tax rate
    this.init();
  }

  init() {
    this.populateOrderSummary();
    this.setupFormValidation();
    this.setupFormSubmission();
    this.setupInputFormatting();
  }

  populateOrderSummary() {
    const orderItemsContainer = document.getElementById('order-items');
    const subtotalElement = document.getElementById('subtotal');
    const shippingElement = document.getElementById('shipping');
    const taxElement = document.getElementById('tax');
    const totalElement = document.getElementById('total');

    if (this.cart.length === 0) {
      // Redirect to home if cart is empty
      window.location.href = 'index.html';
      return;
    }

    // Populate order items
    orderItemsContainer.innerHTML = this.cart.map(item => `
      <div class="order-item">
        <div class="order-item-image">
          <img src="${item.image}" alt="${item.name}">
        </div>
        <div class="order-item-details">
          <h4 class="order-item-name">${item.name}</h4>
          <p class="order-item-price">$${item.price.toFixed(2)}</p>
          <p class="order-item-quantity">Qty: ${item.quantity}</p>
        </div>
      </div>
    `).join('');

    // Calculate totals
    const subtotal = this.cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    const subtotalAmount = subtotal;
    
    // Free shipping over $55
    this.shippingCost = subtotal >= 55 ? 0 : 9.99;
    const shippingAmount = this.shippingCost;
    
    const taxAmount = subtotalAmount * this.taxRate;
    const totalAmount = subtotalAmount + shippingAmount + taxAmount;

    // Update display
    subtotalElement.textContent = `$${subtotalAmount.toFixed(2)}`;
    shippingElement.textContent = shippingAmount === 0 ? 'FREE' : `$${shippingAmount.toFixed(2)}`;
    taxElement.textContent = `$${taxAmount.toFixed(2)}`;
    totalElement.textContent = `$${totalAmount.toFixed(2)}`;

    // Update shipping message
    if (shippingAmount === 0) {
      shippingElement.style.color = '#28a745';
      shippingElement.style.fontWeight = '600';
    } else {
      shippingElement.style.color = '#666';
      shippingElement.style.fontWeight = 'normal';
    }
  }

  setupFormValidation() {
    const form = document.getElementById('checkout-form');
    const inputs = form.querySelectorAll('input[required], select[required]');

    inputs.forEach(input => {
      input.addEventListener('blur', () => this.validateField(input));
      input.addEventListener('input', () => this.clearFieldError(input));
    });
  }

  validateField(field) {
    const value = field.value.trim();
    const fieldName = field.name;
    let isValid = true;
    let errorMessage = '';

    // Remove existing error
    this.clearFieldError(field);

    // Required field validation
    if (!value) {
      isValid = false;
      errorMessage = `${this.getFieldLabel(fieldName)} is required`;
    } else {
      // Specific field validations
      switch (fieldName) {
        case 'email':
          const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          if (!emailRegex.test(value)) {
            isValid = false;
            errorMessage = 'Please enter a valid email address';
          }
          break;
        
        case 'phone':
          const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
          if (!phoneRegex.test(value.replace(/[\s\-\(\)]/g, ''))) {
            isValid = false;
            errorMessage = 'Please enter a valid phone number';
          }
          break;
        
        case 'cardNumber':
          const cardRegex = /^[0-9\s]{13,19}$/;
          if (!cardRegex.test(value)) {
            isValid = false;
            errorMessage = 'Please enter a valid card number';
          }
          break;
        
        case 'expiryDate':
          const expiryRegex = /^(0[1-9]|1[0-2])\/([0-9]{2})$/;
          if (!expiryRegex.test(value)) {
            isValid = false;
            errorMessage = 'Please enter expiry date in MM/YY format';
          } else {
            const [month, year] = value.split('/');
            const currentDate = new Date();
            const currentYear = currentDate.getFullYear() % 100;
            const currentMonth = currentDate.getMonth() + 1;
            
            if (parseInt(year) < currentYear || 
                (parseInt(year) === currentYear && parseInt(month) < currentMonth)) {
              isValid = false;
              errorMessage = 'Card has expired';
            }
          }
          break;
        
        case 'cvv':
          const cvvRegex = /^[0-9]{3,4}$/;
          if (!cvvRegex.test(value)) {
            isValid = false;
            errorMessage = 'Please enter a valid CVV';
          }
          break;
      }
    }

    if (!isValid) {
      this.showFieldError(field, errorMessage);
    } else {
      this.showFieldSuccess(field);
    }

    return isValid;
  }

  getFieldLabel(fieldName) {
    const labels = {
      firstName: 'First Name',
      lastName: 'Last Name',
      email: 'Email Address',
      phone: 'Phone Number',
      address: 'Street Address',
      city: 'City',
      zipCode: 'ZIP Code',
      country: 'Country',
      cardNumber: 'Card Number',
      expiryDate: 'Expiry Date',
      cvv: 'CVV',
      cardName: 'Name on Card'
    };
    return labels[fieldName] || fieldName;
  }

  showFieldError(field, message) {
    field.classList.add('error');
    field.classList.remove('success');
    
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.textContent = message;
    
    field.parentNode.appendChild(errorDiv);
  }

  showFieldSuccess(field) {
    field.classList.add('success');
    field.classList.remove('error');
  }

  clearFieldError(field) {
    field.classList.remove('error', 'success');
    const errorMessage = field.parentNode.querySelector('.error-message');
    if (errorMessage) {
      errorMessage.remove();
    }
  }

  setupInputFormatting() {
    // Card number formatting
    const cardNumberInput = document.getElementById('cardNumber');
    if (cardNumberInput) {
      cardNumberInput.addEventListener('input', (e) => {
        let value = e.target.value.replace(/\s/g, '').replace(/[^0-9]/gi, '');
        let formattedValue = value.match(/.{1,4}/g)?.join(' ') || value;
        e.target.value = formattedValue;
      });
    }

    // Expiry date formatting
    const expiryInput = document.getElementById('expiryDate');
    if (expiryInput) {
      expiryInput.addEventListener('input', (e) => {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length >= 2) {
          value = value.substring(0, 2) + '/' + value.substring(2, 4);
        }
        e.target.value = value;
      });
    }

    // CVV formatting
    const cvvInput = document.getElementById('cvv');
    if (cvvInput) {
      cvvInput.addEventListener('input', (e) => {
        e.target.value = e.target.value.replace(/[^0-9]/g, '');
      });
    }

    // Phone number formatting
    const phoneInput = document.getElementById('phone');
    if (phoneInput) {
      phoneInput.addEventListener('input', (e) => {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length >= 6) {
          value = value.substring(0, 3) + '-' + value.substring(3, 6) + '-' + value.substring(6, 10);
        } else if (value.length >= 3) {
          value = value.substring(0, 3) + '-' + value.substring(3);
        }
        e.target.value = value;
      });
    }
  }

  setupFormSubmission() {
    const form = document.getElementById('checkout-form');
    
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      
      // Validate all fields
      const inputs = form.querySelectorAll('input[required], select[required]');
      let isFormValid = true;
      
      inputs.forEach(input => {
        if (!this.validateField(input)) {
          isFormValid = false;
        }
      });

      if (!isFormValid) {
        this.showNotification('Please fix the errors in the form', 'error');
        return;
      }

      // Process order
      this.processOrder();
    });
  }

  processOrder() {
    const submitBtn = document.querySelector('.place-order-btn');
    const originalText = submitBtn.textContent;
    
    // Show loading state
    submitBtn.disabled = true;
    submitBtn.textContent = 'Processing...';

    // Simulate order processing
    setTimeout(() => {
      // Clear cart
      localStorage.removeItem('cart');
      
      // Show success message
      this.showOrderConfirmation();
      
      // Reset button
      submitBtn.disabled = false;
      submitBtn.textContent = originalText;
    }, 2000);
  }

  showOrderConfirmation() {
    const orderTotal = this.cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    const shipping = orderTotal >= 55 ? 0 : 9.99;
    const tax = orderTotal * this.taxRate;
    const finalTotal = orderTotal + shipping + tax;

    const confirmationHTML = `
      <div class="order-confirmation active">
        <div class="order-confirmation-content">
          <ion-icon name="checkmark-circle" class="order-confirmation-icon"></ion-icon>
          <h3>Order Placed Successfully!</h3>
          <p>Thank you for your order. Your order total is <strong>$${finalTotal.toFixed(2)}</strong> and will be processed shortly.</p>
          <p>You will receive an email confirmation shortly.</p>
          <button class="order-confirmation-btn" onclick="window.location.href='index.html'">Continue Shopping</button>
        </div>
      </div>
    `;

    document.body.insertAdjacentHTML('beforeend', confirmationHTML);

    // Auto redirect after 5 seconds
    setTimeout(() => {
      window.location.href = 'index.html';
    }, 5000);
  }

  showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
      <div class="notification-content">
        <ion-icon name="${type === 'error' ? 'alert-circle' : 'checkmark-circle'}" class="notification-icon"></ion-icon>
        <span>${message}</span>
      </div>
    `;
    
    notification.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      background: ${type === 'error' ? '#dc3545' : '#28a745'};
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
    
    // Remove after 4 seconds
    setTimeout(() => {
      notification.style.transform = 'translateX(100%)';
      setTimeout(() => {
        if (document.body.contains(notification)) {
          document.body.removeChild(notification);
        }
      }, 300);
    }, 4000);
  }
}

// Initialize checkout when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
  new Checkout();
});
