import React, { useState, useEffect } from 'react';
import { 
  ShoppingCart, 
  Shield, 
  Lock, 
  Package, 
  Star, 
  ChevronRight, 
  Menu, 
  X, 
  CreditCard,
  MessageCircle,
  HardDrive,
  Key,
  CheckCircle,
  AlertTriangle,
  WifiOff,
  TrendingUp,
  Coins,
  BarChart3,
  Wallet,
  Gift,
  ArrowUpRight,
  Home,
  ShoppingBag,
  BookOpen,
  Info,
  HelpCircle,
  Settings,
  Trash2,
  Plus,
  Minus,
  Check,
  XCircle,
  Eye,
  EyeOff,
  Bitcoin,
  Ethereum,
  Tether,
  DollarSign
} from 'lucide-react';

const App = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activePage, setActivePage] = useState('home');
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState('cart'); // 'cart', 'shipping', 'payment', 'confirmation'
  const [showPassword, setShowPassword] = useState(false);
  const [orderDetails, setOrderDetails] = useState({
    email: '',
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    zipCode: '',
    country: 'United States',
    paymentMethod: 'credit-card'
  });

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Exchange links
  const exchangeLinks = [
    {
      name: "OKX",
      url: "https://okx.com/join/97395294",
      color: "from-blue-600 to-cyan-600",
      icon: TrendingUp,
      description: "Join 60M+ users with 1:1 reserves",
      logo: "https://placehold.co/120x40/000000/FFFFFF?text=OKX"
    },
    {
      name: "Binance",
      url: "https://www.binance.com/activity/referral-entry/CPA?ref=CPA_00ZV7WCRL8",
      color: "from-yellow-500 to-orange-500",
      icon: Coins,
      description: "World's largest crypto exchange",
      logo: "https://placehold.co/120x40/000000/FFFFFF?text=BNB"
    }
  ];

  const products = [
    {
      id: 1,
      name: "SecureX Hardware Wallet",
      price: 129,
      category: "Hardware Wallets",
      image: "https://placehold.co/400x400/1a1a1a/00ff88?text=Hardware+Wallet",
      rating: 4.9,
      reviews: 2156,
      features: ["Secure Element Chip", "1000+ Coins Supported", "OLED Display", "PIN Protection"],
      securityFeatures: ["FIPS 140-2 Level 3 Certified", "Tamper-Evident Seals", "Open Source Firmware", "Real-time Phishing Protection"],
      coins: ["BTC", "ETH", "XRP", "ADA", "DOT", "SOL", "LTC", "DOGE"],
      isNew: true,
      badge: "BESTSELLER",
      description: "Professional-grade hardware wallet with military-grade security for serious crypto investors."
    },
    {
      id: 2,
      name: "Crypto USB Vault Pro",
      price: 79,
      category: "Crypto USB Wallets",
      image: "https://placehold.co/400x400/1a1a1a/00ff88?text=USB+Vault",
      rating: 4.7,
      reviews: 892,
      features: ["AES-256 Hardware Encryption", "Password Protected", "512GB Storage", "USB 3.2 Gen 2"],
      securityFeatures: ["Military-Grade Encryption", "Brute Force Protection", "Auto-Lock After Inactivity", "EMI Shielding"],
      coins: ["BTC", "ETH", "LTC", "DOGE", "XMR"],
      isNew: false,
      badge: "VALUE PICK",
      description: "Encrypted USB drive specifically designed for crypto storage with automatic security features."
    },
    {
      id: 3,
      name: "VaultSSD Military Elite",
      price: 199,
      category: "Encrypted Hard Disks",
      image: "https://placehold.co/400x400/1a1a1a/00ff88?text=Encrypted+SSD",
      rating: 4.8,
      reviews: 634,
      features: ["2TB Storage Capacity", "Military-Grade Encryption", "Shock & Water Resistant", "10-Year Warranty"],
      securityFeatures: ["Self-Encrypting Drive Technology", "Zero Knowledge Architecture", "Physical Destruction Resistance", "Faraday Cage Protection"],
      coins: ["All Cryptocurrencies"],
      isNew: true,
      badge: "PREMIUM",
      description: "Military-grade encrypted SSD built for long-term cold storage of your entire crypto portfolio."
    },
    {
      id: 4,
      name: "Air-Gap Pro Wallet",
      price: 159,
      category: "Hardware Wallets",
      image: "https://placehold.co/400x400/1a1a1a/00ff88?text=AirGap+Wallet",
      rating: 4.9,
      reviews: 1247,
      features: ["100% Air-Gapped Operation", "QR Code Transactions Only", "No USB/Bluetooth/WiFi", "Large OLED Screen"],
      securityFeatures: ["Zero Network Attack Surface", "Private Keys Never Leave Device", "Open Source Verification", "Secure Boot Process"],
      coins: ["BTC", "ETH", "XMR", "ZEC", "DASH", "LTC"],
      isNew: true,
      badge: "ULTRA SECURE",
      description: "The ultimate in security - completely disconnected from all networks for maximum protection."
    },
    {
      id: 5,
      name: "Titan Metal Seed Vault",
      price: 49,
      category: "Metal Seed Backups",
      image: "https://placehold.co/400x400/1a1a1a/00ff88?text=Metal+Backup",
      rating: 4.9,
      reviews: 3421,
      features: ["Premium Stainless Steel", "Fireproof up to 2000°F", "Waterproof & Corrosion Resistant", "Tamper-Evident Design"],
      securityFeatures: ["Indestructible Physical Storage", "Acid & Chemical Resistant", "Lifetime Durability Guarantee", "No Digital Components"],
      coins: ["Universal - All Wallets"],
      isNew: false,
      badge: "ESSENTIAL",
      description: "Fireproof and waterproof metal backup that will protect your recovery phrase for generations."
    },
    {
      id: 6,
      name: "ColdSafe Complete Bundle",
      price: 199,
      originalPrice: 249,
      category: "Bundles",
      image: "https://placehold.co/400x400/1a1a1a/00ff88?text=Bundle+Kit",
      rating: 4.8,
      reviews: 876,
      features: ["SecureX Hardware Wallet", "Titan Metal Seed Backup", "Premium Carrying Case", "Step-by-Step Setup Guide"],
      securityFeatures: ["Complete Cold Storage Solution", "Redundant Backup System", "Professional Setup Support", "Priority Customer Service"],
      coins: ["All Major Cryptocurrencies"],
      isNew: true,
      badge: "BEGINNER KIT",
      description: "Everything you need to start secure crypto storage - perfect for beginners and professionals alike."
    }
  ];

  const navigation = [
    { name: 'Home', href: 'home', icon: Home },
    { name: 'Shop', href: 'shop', icon: ShoppingBag },
    { name: 'Exchanges', href: 'exchanges', icon: TrendingUp },
    { name: 'Learn', href: 'learn', icon: BookOpen }
  ];

  const securityHighlights = [
    {
      icon: AlertTriangle,
      title: "Never Buy Used Hardware",
      description: "Used hardware wallets can be compromised with malicious firmware. We only sell brand-new, factory-sealed devices directly from manufacturers."
    },
    {
      icon: WifiOff,
      title: "True Air-Gapped Security",
      description: "Our air-gapped wallets never connect to any network, completely eliminating remote attack vectors and keeping your private keys secure."
    }
  ];

  // Cart functions
  const addToCart = (product) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id);
      if (existingItem) {
        return prevCart.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      } else {
        return [...prevCart, { ...product, quantity: 1 }];
      }
    });
    setShowCart(true);
  };

  const removeFromCart = (productId) => {
    setCart(prevCart => prevCart.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart(prevCart =>
      prevCart.map(item =>
        item.id === productId ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const getCartTotal = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const getCartItemCount = () => {
    return cart.reduce((count, item) => count + item.quantity, 0);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setOrderDetails(prev => ({ ...prev, [name]: value }));
  };

  const handleCheckout = () => {
    if (checkoutStep === 'cart' && cart.length === 0) return;
    if (checkoutStep === 'shipping') {
      // Validate shipping info
      if (!orderDetails.email || !orderDetails.firstName || !orderDetails.address) {
        alert('Please fill in all required shipping fields');
        return;
      }
    }
    
    const nextSteps = {
      'cart': 'shipping',
      'shipping': 'payment',
      'payment': 'confirmation'
    };
    setCheckoutStep(nextSteps[checkoutStep]);
  };

  const resetCheckout = () => {
    setCheckoutStep('cart');
    setCart([]);
    setOrderDetails({
      email: '',
      firstName: '',
      lastName: '',
      address: '',
      city: '',
      zipCode: '',
      country: 'United States',
      paymentMethod: 'credit-card'
    });
  };

  // Page components
  const HomePage = () => (
    <>
      <section className="relative overflow-hidden min-h-screen flex items-center">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-black to-gray-900"></div>
        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center space-x-2 bg-green-900/20 border border-green-700/30 rounded-full px-4 py-2 mb-6">
              <Shield className="h-4 w-4 text-green-400" />
              <span className="text-green-300 text-sm font-medium">
                MILITARY-GRADE CRYPTO SECURITY
              </span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
              Secure Your Crypto Assets
              <span className="block bg-gradient-to-r from-green-400 to-cyan-400 bg-clip-text text-transparent">
                With Premium Cold Storage
              </span>
            </h1>
            
            <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
              Fireproof metal backups, air-gapped wallets, and encrypted storage solutions — 
              all designed to keep your digital assets safe from hackers and disasters.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={() => setActivePage('shop')}
                className="bg-gradient-to-r from-green-600 to-cyan-600 hover:from-green-500 hover:to-cyan-500 px-8 py-4 rounded-lg font-semibold text-lg transition-all transform hover:scale-105 shadow-lg hover:shadow-green-500/20"
              >
                Shop Secure Products
              </button>
              <button 
                onClick={() => setActivePage('exchanges')}
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 px-8 py-4 rounded-lg font-semibold text-lg transition-all transform hover:scale-105 shadow-lg hover:shadow-blue-500/20"
              >
                Buy & Trade Crypto
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-900/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6">
            {securityHighlights.map((highlight, index) => (
              <div key={index} className="bg-gray-900/50 border border-gray-800 rounded-xl p-6 hover:border-green-500/30 transition-all group">
                <div className="w-12 h-12 bg-red-900/20 rounded-lg flex items-center justify-center mb-4 group-hover:bg-red-800/30 transition-colors">
                  <highlight.icon className="h-6 w-6 text-red-400" />
                </div>
                <h3 className="font-semibold text-lg mb-2 text-red-300">{highlight.title}</h3>
                <p className="text-gray-400 text-sm">{highlight.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );

  const ShopPage = () => (
    <section className="py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Premium Security Products</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Every device is factory-sealed, tamper-evident, and comes with our authenticity guarantee.
          </p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6 lg:gap-8">
          {products.map((product) => (
            <div key={product.id} className="bg-gray-900/50 border border-gray-800 rounded-xl overflow-hidden hover:border-green-500/30 transition-all group">
              <div className="relative">
                <div className="aspect-square w-full bg-gray-800 rounded-t-xl overflow-hidden">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                
                {product.badge && (
                  <div className="absolute top-4 left-4">
                    <span className="bg-gradient-to-r from-green-600 to-cyan-600 text-white text-xs font-bold px-2 py-1 rounded-full">
                      {product.badge}
                    </span>
                  </div>
                )}
              </div>
              
              <div className="p-6">
                <div className="flex items-center mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`h-4 w-4 ${i < Math.floor(product.rating) ? 'text-yellow-400 fill-current' : 'text-gray-600'}`} />
                  ))}
                  <span className="text-sm text-gray-400 ml-2">({product.reviews})</span>
                </div>
                
                <h3 className="font-semibold text-lg mb-1 group-hover:text-green-400 transition-colors">{product.name}</h3>
                <p className="text-gray-400 text-sm mb-2">{product.category}</p>
                <p className="text-gray-300 text-sm mb-3 line-clamp-2">{product.description}</p>
                
                <div className="flex items-center mb-3">
                  <span className="text-xl font-bold text-green-400">${product.price}</span>
                  {product.originalPrice && (
                    <span className="text-gray-500 line-through ml-2">${product.originalPrice}</span>
                  )}
                </div>
                
                <button 
                  onClick={() => addToCart(product)}
                  className="w-full bg-gradient-to-r from-green-600 to-cyan-600 hover:from-green-500 hover:to-cyan-500 py-2.5 rounded-lg font-medium transition-all transform hover:scale-105"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );

  const ExchangesPage = () => (
    <section className="py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Buy & Trade Crypto</h2>
          <p className="text-gray-300 max-w-2xl mx-auto text-lg">
            Partner with trusted exchanges to buy your first crypto or trade like a pro.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-2xl mx-auto">
          {exchangeLinks.map((exchange, index) => {
            const IconComponent = exchange.icon;
            return (
              <a 
                key={index}
                href={exchange.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`bg-gray-900/50 border border-gray-800 rounded-xl p-6 hover:scale-105 transition-all transform hover:shadow-xl group ${
                  exchange.name === 'OKX' ? 'border-blue-500/30 hover:border-blue-500/50' :
                  'border-yellow-500/30 hover:border-yellow-500/50'
                }`}
              >
                <div className="flex items-center mb-4">
                  <div className={`w-12 h-12 bg-gradient-to-r ${exchange.color} rounded-lg flex items-center justify-center mr-4 group-hover:scale-110 transition-transform`}>
                    <IconComponent className="h-6 w-6 text-white" />
                  </div>
                  <img src={exchange.logo} alt={exchange.name} className="h-8" />
                </div>
                <p className="text-gray-400 text-sm mb-4">{exchange.description}</p>
                <div className="bg-gradient-to-r from-gray-700 to-gray-600 hover:from-gray-600 hover:to-gray-500 text-white px-4 py-2 rounded-lg text-sm font-medium inline-flex items-center transition-all group-hover:shadow-lg">
                  Register Now
                  <ArrowUpRight className="h-4 w-4 ml-1 group-hover:translate-x-1 transition-transform" />
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );

  const LearnPage = () => (
    <section className="py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Crypto Security Academy</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Expert guides and best practices to keep your digital assets safe.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 hover:border-green-500/30 transition-all group">
            <div className="w-12 h-12 bg-green-900/30 rounded-lg flex items-center justify-center mb-4 group-hover:bg-green-800/40 transition-colors">
              <Lock className="h-6 w-6 text-green-400" />
            </div>
            <h3 className="font-semibold text-lg mb-2 group-hover:text-green-400 transition-colors">Hardware Wallets vs Paper Wallets</h3>
            <p className="text-gray-400 text-sm mb-4">
              Comprehensive comparison of security, durability, and ease of use.
            </p>
            <button className="text-green-400 hover:text-green-300 text-sm font-medium flex items-center group/button">
              Read Complete Guide <ChevronRight className="h-4 w-4 ml-1 group-hover/button:translate-x-1 transition-transform" />
            </button>
          </div>
          
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 hover:border-green-500/30 transition-all group">
            <div className="w-12 h-12 bg-cyan-900/30 rounded-lg flex items-center justify-center mb-4 group-hover:bg-cyan-800/40 transition-colors">
              <Shield className="h-6 w-6 text-cyan-400" />
            </div>
            <h3 className="font-semibold text-lg mb-2 group-hover:text-cyan-400 transition-colors">How to Verify Your Hardware Wallet Is Genuine</h3>
            <p className="text-gray-400 text-sm mb-4">
              Step-by-step verification process to ensure your device hasn't been tampered with.
            </p>
            <button className="text-cyan-400 hover:text-cyan-300 text-sm font-medium flex items-center group/button">
              Learn Verification Steps <ChevronRight className="h-4 w-4 ml-1 group-hover/button:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );

  const renderCurrentPage = () => {
    if (activePage === 'cart' || activePage === 'checkout') {
      return <CartPage />;
    }
    switch(activePage) {
      case 'home': return <HomePage />;
      case 'shop': return <ShopPage />;
      case 'exchanges': return <ExchangesPage />;
      case 'learn': return <LearnPage />;
      default: return <HomePage />;
    }
  };

  const CartPage = () => {
    if (checkoutStep === 'confirmation') {
      return (
        <section className="py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mx-auto text-center">
              <div className="w-20 h-20 bg-green-900/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="h-12 w-12 text-green-400" />
              </div>
              <h2 className="text-3xl font-bold mb-4">Order Confirmed!</h2>
              <p className="text-gray-300 mb-8">
                Your order has been successfully placed. You'll receive a confirmation email shortly with your order details.
              </p>
              <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-6 mb-8">
                <h3 className="font-semibold mb-4">Order Summary</h3>
                <div className="space-y-2 text-left">
                  <p><strong>Email:</strong> {orderDetails.email}</p>
                  <p><strong>Total:</strong> ${getCartTotal().toFixed(2)}</p>
                  <p><strong>Items:</strong> {getCartItemCount()} items</p>
                </div>
              </div>
              <button 
                onClick={resetCheckout}
                className="bg-gradient-to-r from-green-600 to-cyan-600 hover:from-green-500 hover:to-cyan-500 px-8 py-3 rounded-lg font-semibold transition-all"
              >
                Continue Shopping
              </button>
            </div>
          </div>
        </section>
      );
    }

    return (
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center mb-8">
              <button 
                onClick={() => {
                  if (checkoutStep === 'cart') {
                    setActivePage('shop');
                  } else if (checkoutStep === 'shipping') {
                    setCheckoutStep('cart');
                  } else if (checkoutStep === 'payment') {
                    setCheckoutStep('shipping');
                  }
                }}
                className="flex items-center text-green-400 hover:text-green-300 mr-4"
              >
                <ChevronRight className="h-5 w-5 rotate-180" />
                Back
              </button>
              <h2 className="text-3xl font-bold">
                {checkoutStep === 'cart' ? 'Your Cart' : 
                 checkoutStep === 'shipping' ? 'Shipping Information' : 
                 'Payment Method'}
              </h2>
            </div>

            {checkoutStep === 'cart' && (
              <div className="bg-gray-900/50 border border-gray-800 rounded-xl">
                {cart.length === 0 ? (
                  <div className="text-center py-12">
                    <ShoppingCart className="h-16 w-16 text-gray-600 mx-auto mb-4" />
                    <h3 className="text-xl font-semibold mb-2">Your cart is empty</h3>
                    <p className="text-gray-400 mb-6">Add some products to get started</p>
                    <button 
                      onClick={() => setActivePage('shop')}
                      className="bg-gradient-to-r from-green-600 to-cyan-600 hover:from-green-500 hover:to-cyan-500 px-6 py-2 rounded-lg font-medium"
                    >
                      Shop Products
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="p-6 border-b border-gray-800">
                      {cart.map((item) => (
                        <div key={item.id} className="flex items-center mb-4 last:mb-0">
                          <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded-lg mr-4" />
                          <div className="flex-1">
                            <h3 className="font-semibold">{item.name}</h3>
                            <p className="text-gray-400 text-sm">${item.price}</p>
                          </div>
                          <div className="flex items-center space-x-2 mr-4">
                            <button 
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700"
                            >
                              <Minus className="h-4 w-4" />
                            </button>
                            <span className="w-8 text-center">{item.quantity}</span>
                            <button 
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700"
                            >
                              <Plus className="h-4 w-4" />
                            </button>
                          </div>
                          <button 
                            onClick={() => removeFromCart(item.id)}
                            className="text-red-400 hover:text-red-300"
                          >
                            <Trash2 className="h-5 w-5" />
                          </button>
                        </div>
                      ))}
                    </div>
                    <div className="p-6">
                      <div className="flex justify-between items-center mb-6">
                        <span className="text-xl font-bold">Total: ${getCartTotal().toFixed(2)}</span>
                        <button 
                          onClick={() => handleCheckout()}
                          className="bg-gradient-to-r from-green-600 to-cyan-600 hover:from-green-500 hover:to-cyan-500 px-6 py-2 rounded-lg font-semibold"
                        >
                          Proceed to Checkout
                        </button>
                      </div>
                    </div>
                  </>
                )}
              </div>
            )}

            {checkoutStep === 'shipping' && (
              <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  <div>
                    <label className="block text-sm font-medium mb-1">Email *</label>
                    <input
                      type="email"
                      name="email"
                      value={orderDetails.email}
                      onChange={handleInputChange}
                      className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-green-500"
                      placeholder="your@email.com"
                    />
                  </div>
                  <div></div>
                  <div>
                    <label className="block text-sm font-medium mb-1">First Name *</label>
                    <input
                      type="text"
                      name="firstName"
                      value={orderDetails.firstName}
                      onChange={handleInputChange}
                      className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-green-500"
                      placeholder="John"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Last Name</label>
                    <input
                      type="text"
                      name="lastName"
                      value={orderDetails.lastName}
                      onChange={handleInputChange}
                      className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-green-500"
                      placeholder="Doe"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium mb-1">Address *</label>
                    <input
                      type="text"
                      name="address"
                      value={orderDetails.address}
                      onChange={handleInputChange}
                      className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-green-500"
                      placeholder="123 Main St"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">City</label>
                    <input
                      type="text"
                      name="city"
                      value={orderDetails.city}
                      onChange={handleInputChange}
                      className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-green-500"
                      placeholder="New York"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">ZIP Code</label>
                    <input
                      type="text"
                      name="zipCode"
                      value={orderDetails.zipCode}
                      onChange={handleInputChange}
                      className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-green-500"
                      placeholder="10001"
                    />
                  </div>
                </div>
                <div className="flex justify-end">
                  <button 
                    onClick={() => handleCheckout()}
                    className="bg-gradient-to-r from-green-600 to-cyan-600 hover:from-green-500 hover:to-cyan-500 px-6 py-2 rounded-lg font-semibold"
                  >
                    Continue to Payment
                  </button>
                </div>
              </div>
            )}

            {checkoutStep === 'payment' && (
              <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-6">
                <h3 className="font-semibold mb-4">Payment Method</h3>
                <div className="space-y-4 mb-6">
                  <label className="flex items-center space-x-3 cursor-pointer">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="credit-card"
                      checked={orderDetails.paymentMethod === 'credit-card'}
                      onChange={handleInputChange}
                      className="form-radio text-green-500"
                    />
                    <CreditCard className="h-5 w-5 text-green-400" />
                    <span>Credit/Debit Card</span>
                  </label>
                  
                  <label className="flex items-center space-x-3 cursor-pointer">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="crypto"
                      checked={orderDetails.paymentMethod === 'crypto'}
                      onChange={handleInputChange}
                      className="form-radio text-green-500"
                    />
                    <Bitcoin className="h-5 w-5 text-orange-400" />
                    <span>Cryptocurrency (BTC, ETH, USDT)</span>
                  </label>
                </div>

                {orderDetails.paymentMethod === 'credit-card' && (
                  <div className="space-y-4 mb-6">
                    <div>
                      <label className="block text-sm font-medium mb-1">Card Number *</label>
                      <input
                        type="text"
                        className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-green-500"
                        placeholder="1234 5678 9012 3456"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium mb-1">Expiry Date *</label>
                        <input
                          type="text"
                          className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-green-500"
                          placeholder="MM/YY"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-1">CVV *</label>
                        <div className="relative">
                          <input
                            type={showPassword ? "text" : "password"}
                            className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-green-500 pr-10"
                            placeholder="123"
                          />
                          <button
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                          >
                            {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {orderDetails.paymentMethod === 'crypto' && (
                  <div className="bg-blue-900/20 border border-blue-700/30 rounded-lg p-4 mb-6">
                    <h4 className="font-medium mb-2">Cryptocurrency Payment</h4>
                    <p className="text-sm text-gray-300 mb-3">
                      After placing your order, you'll receive wallet addresses for BTC, ETH, and USDT.
                      Payment must be received within 30 minutes to complete your order.
                    </p>
                    <div className="flex space-x-4">
                      <div className="flex items-center space-x-1">
                        <Bitcoin className="h-4 w-4 text-orange-400" />
                        <span className="text-xs">BTC</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Ethereum className="h-4 w-4 text-purple-400" />
                        <span className="text-xs">ETH</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Tether className="h-4 w-4 text-green-400" />
                        <span className="text-xs">USDT</span>
                      </div>
                    </div>
                  </div>
                )}

                <div className="border-t border-gray-800 pt-4">
                  <div className="flex justify-between items-center mb-4">
                    <span>Subtotal:</span>
                    <span>${getCartTotal().toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between items-center mb-4">
                    <span>Shipping:</span>
                    <span>Free</span>
                  </div>
                  <div className="flex justify-between items-center text-xl font-bold">
                    <span>Total:</span>
                    <span>${getCartTotal().toFixed(2)}</span>
                  </div>
                </div>

                <div className="mt-6 flex justify-end">
                  <button 
                    onClick={() => handleCheckout()}
                    className="bg-gradient-to-r from-green-600 to-cyan-600 hover:from-green-500 hover:to-cyan-500 px-6 py-2 rounded-lg font-semibold"
                  >
                    Place Order
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    );
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Security Warning Banner */}
      <div className="bg-red-900/20 border-b border-red-700/30 py-2 text-center">
        <div className="flex items-center justify-center space-x-2 text-red-300 text-sm">
          <AlertTriangle className="h-4 w-4 flex-shrink-0" />
          <span className="font-medium">⚠️ NEVER ENTER YOUR SEED PHRASE ON ANY WEBSITE, APP, OR SHARE IT WITH ANYONE</span>
        </div>
      </div>

      {/* Header */}
      <header className={`sticky top-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-gray-900/95 backdrop-blur-sm border-b border-gray-800 py-2' : 'bg-transparent py-4'}`}>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-12 sm:h-16">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <span className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-green-400 to-cyan-400 bg-clip-text text-transparent">
                  CRYPTOVAULT
                </span>
              </div>
            </div>

            <nav className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-4">
                {navigation.map((item) => {
                  const IconComponent = item.icon;
                  return (
                    <button
                      key={item.name}
                      onClick={() => setActivePage(item.href)}
                      className={`flex items-center space-x-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                        activePage === item.href 
                          ? 'bg-gradient-to-r from-green-600 to-cyan-600 text-white' 
                          : 'text-gray-300 hover:text-green-400 hover:bg-gray-800/50'
                      }`}
                    >
                      <IconComponent className="h-4 w-4" />
                      <span>{item.name}</span>
                    </button>
                  );
                })}
              </div>
            </nav>

            <div className="flex items-center space-x-2 sm:space-x-4">
              <button 
                onClick={() => {
                  setActivePage('cart');
                  setCheckoutStep('cart');
                }}
                className="flex items-center space-x-1 sm:space-x-2 bg-gradient-to-r from-green-600 to-cyan-600 hover:from-green-500 hover:to-cyan-500 px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg transition-all relative"
              >
                <ShoppingCart className="h-3 w-3 sm:h-4 sm:w-4" />
                {getCartItemCount() > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">
                    {getCartItemCount()}
                  </span>
                )}
                <span className="hidden sm:inline text-xs sm:text-sm">Cart</span>
              </button>
              
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden p-1.5 sm:p-2 rounded-md text-gray-400 hover:text-white"
              >
                {mobileMenuOpen ? <X className="h-5 w-5 sm:h-6 sm:w-6" /> : <Menu className="h-5 w-5 sm:h-6 sm:w-6" />}
              </button>
            </div>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden bg-gray-800/95 backdrop-blur-sm border-t border-gray-700">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navigation.map((item) => {
                const IconComponent = item.icon;
                return (
                  <button
                    key={item.name}
                    onClick={() => {
                      setActivePage(item.href);
                      setMobileMenuOpen(false);
                    }}
                    className={`flex items-center space-x-2 w-full text-left px-3 py-2 rounded-md text-base font-medium ${
                      activePage === item.href 
                        ? 'text-green-400 bg-gray-800/50' 
                        : 'text-gray-300 hover:text-green-400'
                    }`}
                  >
                    <IconComponent className="h-5 w-5" />
                    <span>{item.name}</span>
                  </button>
                );
              })}
              <button
                onClick={() => {
                  setActivePage('cart');
                  setMobileMenuOpen(false);
                }}
                className="flex items-center space-x-2 w-full text-left px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-green-400"
              >
                <ShoppingBag className="h-5 w-5" />
                <span>Cart ({getCartItemCount()})</span>
              </button>
            </div>
          </div>
        )}
      </header>

      <main>
        {renderCurrentPage()}
      </main>

      <footer className="bg-gray-900 border-t border-gray-800 py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-gray-500 text-sm">
            <p className="mb-2">© 2026 CryptoVault Security. All rights reserved.</p>
            <p className="flex flex-wrap justify-center gap-4">
              <a href="#" className="hover:text-green-400 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-green-400 transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-green-400 transition-colors">Refund Policy</a>
            </p>
            <p className="mt-2 text-xs text-gray-600">
              SSL Secured | PCI Compliant | Official Authorized Distributor
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
