# 🛒 Yagout E-Commerce Website

A modern, responsive e-commerce website built with **pure JavaScript** and integrated with **YagoutPay** payment gateway. This project features client-side encryption for secure payment processing without requiring a backend server.

## 🚀 Features

- **Pure JavaScript Implementation** - No backend server required
- **Secure Payment Processing** - Client-side AES-256-CBC encryption
- **Responsive Design** - Mobile-first approach with modern UI
- **Shopping Cart** - Full cart functionality with localStorage
- **Payment Gateway Integration** - Direct integration with YagoutPay API
- **Multiple Payment Methods** - Telebirr, CBE, Awash Bank support
- **Order Management** - Complete checkout flow with order tracking

## 🔐 Security & Encryption

### Encryption Methods

The website uses **dual encryption approach** for maximum compatibility:

#### **Primary: Web Crypto API (AES-256-CBC)**
- Modern browsers (Chrome, Firefox, Safari, Edge)
- Built-in browser encryption
- More secure and performant

#### **Fallback: CryptoJS (AES-256-CBC)**
- Older browsers or if Web Crypto API fails
- External library loaded from CDN
- Maintains same security standards

### Encryption Configuration

```javascript
const MERCHANT_ID = '202508080001';
const ENCRYPTION_KEY = 'IG3CNW5uNrUO2mU2htUOWb9rgXCF7XMAXmL63d7wNZo='; // Base64 encoded
const IV = '0123456789abcdef'; // Fixed 16-byte IV
```

**⚠️ Important Security Notes:**
- The encryption key is **Base64 encoded** and decoded to exactly **32 bytes (256 bits)** for AES-256-CBC encryption
- The IV (Initialization Vector) must be exactly **16 bytes** for AES-CBC mode
- All payment data is encrypted **before** being sent to YagoutPay API
- No sensitive data is stored in localStorage or transmitted in plain text

## 📁 Project Structure

```
anon-ecommerce-website/
├── assets/
│   ├── css/
│   │   ├── style-prefix.css      # Main stylesheet
│   │   ├── checkout.css          # Checkout page styles
│   │   └── style.css             # Additional styles
│   ├── js/
│   │   ├── script.js             # Main JavaScript functionality
│   │   └── checkout.js           # Checkout-specific scripts
│   └── images/                   # All website images and icons
├── index.html                    # Main homepage
├── checkout.html                 # Checkout and payment page
└── README.md                     # This file
```

## 🛠️ Setup & Installation

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- No server or backend required!

### Quick Start

1. **Clone or Download** the project files
2. **Open `index.html`** in your web browser
3. **Start shopping!** - The website works immediately

### Local Development Server (Optional)

For better development experience, you can use a local server:

#### Using Python (if installed):
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

#### Using Node.js (if installed):
```bash
npx http-server
```

#### Using PHP (if installed):
```bash
php -S localhost:8000
```

Then open `http://localhost:8000` in your browser.

## 🎯 How It Works

### Payment Flow

1. **User browses products** → Add items to cart
2. **Proceed to checkout** → Fill customer and billing information
3. **Select payment method** → Choose from Telebirr, CBE, or Awash Bank
4. **Data encryption** → Payment data encrypted using AES-256-CBC
5. **API call to YagoutPay** → Direct integration with payment gateway
6. **Payment processing** → Real-time payment verification
7. **Order confirmation** → Success/failure handling with detailed feedback

### Technical Implementation

```javascript
// 1. Collect form data
const orderData = collectFormData();

// 2. Build payment structure
const paymentData = buildPaymentData(orderData);

// 3. Encrypt payment data
const encryptedData = await encryptPaymentData(paymentData);

// 4. Send to YagoutPay API
const result = await callYagoutPayAPI({
  merchantId: MERCHANT_ID,
  merchantRequest: encryptedData
});

// 5. Handle response
handlePaymentResponse(result);
```

## 🔧 Configuration

### Payment Gateway Settings

Update these values in `checkout.html` for your merchant account:

```javascript
const MERCHANT_ID = 'YOUR_MERCHANT_ID';
const ENCRYPTION_KEY = 'YOUR_BASE64_ENCODED_KEY';
const YAGOUTPAY_API_URL = 'https://uatcheckout.yagoutpay.com/ms-transaction-core-1-0/apiRedirection/apiIntegration';
```

### Payment Methods

Supported payment methods (configurable in checkout form):
- **Telebirr** - Mobile money payment
- **CBE** - Commercial Bank of Ethiopia
- **Awash Bank** - Local bank integration

## 🧪 Testing

### Test the Encryption

1. Open `checkout.html` in your browser
2. Fill out the checkout form with test data
3. Submit the form to test the payment flow
4. Check browser console for encryption logs

### Test Data

Use these test values for development:
- **Customer Name**: Test User
- **Email**: test@example.com
- **Mobile**: +251911234567
- **Amount**: 1.00 ETB (minimum test amount)

## 🚀 Deployment

### Static Hosting

This website can be deployed to any static hosting service:

- **GitHub Pages** - Free hosting for public repositories
- **Netlify** - Drag and drop deployment
- **Vercel** - Git-based deployment
- **AWS S3** - Static website hosting
- **Any web server** - Just upload the files

### Production Considerations

1. **Update API URL** - Change from UAT to production endpoint
2. **Update Merchant ID** - Use your production merchant ID
3. **Update Encryption Key** - Use your production encryption key
4. **Enable HTTPS** - Required for secure payment processing
5. **Test thoroughly** - Verify all payment methods work

## 🎨 Customization

### Styling
- Modify `assets/css/style-prefix.css` for main styling
- Update `assets/css/checkout.css` for checkout page styling
- All styles use CSS custom properties for easy theming

### Functionality
- Edit `assets/js/script.js` for main website functionality
- Modify `checkout.html` for payment flow changes
- Add new payment methods in the wallet_type select options

## 🔍 Browser Compatibility

### Supported Browsers
- **Chrome** 60+ (Web Crypto API)
- **Firefox** 55+ (Web Crypto API)
- **Safari** 11+ (Web Crypto API)
- **Edge** 79+ (Web Crypto API)
- **Older browsers** (CryptoJS fallback)

### Feature Detection
The website automatically detects browser capabilities and uses the appropriate encryption method.

## 📞 Support & Contact

- **Email**: lidetuketema495@gmail.com
- **Phone**: 0972315453

## 📄 License

This project is proprietary software. All rights reserved.

## 🎉 Benefits of Pure JavaScript Approach

- **Simpler Setup**: No server configuration needed
- **Faster Development**: Just open HTML files
- **Better Performance**: No network calls to backend
- **Easier Deployment**: Static files only
- **Same Security**: Encryption still happens before API calls
- **Cost Effective**: No server hosting required
- **Scalable**: Can handle high traffic with CDN

---

**Ready to start?** Just open `index.html` in your browser and begin shopping! 🛒
