"use client";

export default function Page() {
  return (
    <div className="min-h-screen">
      <nav className="fixed top-0 w-full backdrop-blur-lg z-50 border-b" style={{borderColor: '#334155', background: '#0f172add'}}>
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold">Milkia</h1>
          <div className="flex gap-4 items-center">
            <a href="#features" className="hover:opacity-70 transition">Features</a>
            <a href="#products" className="hover:opacity-70 transition">Products</a>
            <a href="#faq" className="hover:opacity-70 transition">FAQ</a>
            <button className="rounded-lg px-6 py-2 font-semibold shadow-md hover:opacity-90 transition" style={{background: '#6366f1'}}>
              Get Started
            </button>
          </div>
        </div>
      </nav>

      <main className="pt-20">
        <section className="text-center py-32 min-h-screen flex items-center justify-center relative overflow-hidden">
          <div className="absolute inset-0 opacity-10" style={{background: 'radial-gradient(circle at 50% 50%, #6366f1 0%, transparent 70%)'}}></div>
          <div className="max-w-6xl mx-auto px-6 relative z-10">
            <h1 className="text-6xl md:text-8xl font-bold mb-6 animate-fade-in">Revolutionize Local Milk Delivery</h1>
            <p className="text-2xl md:text-3xl opacity-90 mb-10 max-w-4xl mx-auto leading-relaxed">Empowering local milk vendors to bring fresh dairy to your doorstep every morning.</p>
            <div className="flex gap-6 justify-center flex-wrap">
              <button className="rounded-xl px-10 py-5 text-xl font-bold shadow-xl hover:scale-105 transition" style={{background: '#6366f1'}}>
                Get Started
              </button>
              <button className="rounded-xl border-2 px-10 py-5 text-xl font-semibold hover:bg-white hover:bg-opacity-10 transition" style={{borderColor: '#334155'}}>
                Learn More
              </button>
            </div>
          </div>
        </section>

        
        <section className="py-20 max-w-6xl mx-auto px-6">
          <div className="rounded-2xl p-12" style={{background: 'linear-gradient(135deg, #6366f1 0%, #ec4899 100%)'}}>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              
          <div className="text-center">
            <div className="text-5xl font-bold mb-2" style={{color: '#6366f1'}}>
              10K+
            </div>
            <div className="text-xl opacity-80">Customers</div>
          </div>
          <div className="text-center">
            <div className="text-5xl font-bold mb-2" style={{color: '#6366f1'}}>
              500+
            </div>
            <div className="text-xl opacity-80">Vendors</div>
          </div>
          <div className="text-center">
            <div className="text-5xl font-bold mb-2" style={{color: '#6366f1'}}>
              99%
            </div>
            <div className="text-xl opacity-80">Customer Satisfaction</div>
          </div>
          <div className="text-center">
            <div className="text-5xl font-bold mb-2" style={{color: '#6366f1'}}>
              24/7
            </div>
            <div className="text-xl opacity-80">Support</div>
          </div>
            </div>
          </div>
        </section>
        
        <section className="py-24 max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-5xl font-bold mb-6">About Us</h2>
              <p className="text-lg opacity-90 leading-relaxed mb-6">Milkia is a modern platform designed to bridge the gap between local milk vendors and their communities. With the vision to promote fresh and sustainable dairy consumption, Milkia allows vendors to expand their reach and customers to enjoy the convenience of doorstep delivery. Our platform is intuitive, designed for seamless navigation, and committed to supporting local businesses thrive in the digital age. By empowering vendors with advanced tools and connecting customers with quality products, Milkia is reshaping the way fresh milk reaches your home.</p>
              <div className="rounded-xl p-6 mb-4" style={{background: "#1e293b"}}><div className="font-bold mb-2">Our Mission</div><p className="opacity-80">To empower local milk vendors and provide customers with fresh, sustainable dairy products with unmatched convenience.</p></div>
              <div className="rounded-xl p-6" style={{background: "#1e293b"}}><div className="font-bold mb-2">Our Vision</div><p className="opacity-80">To become the leading digital platform for connecting communities with local fresh milk vendors worldwide.</p></div>
            </div>
            <div className="rounded-xl p-12 text-center" style={{background: '#1e293b'}}>
              <div className="text-6xl mb-4">🚀</div>
              <h3 className="text-2xl font-bold">Innovation Driven</h3>
            </div>
          </div>
        </section>

        <section id="features" className="py-24 max-w-7xl mx-auto px-6">
          <h2 className="text-5xl font-bold text-center mb-4">Features</h2>
          <p className="text-xl text-center opacity-80 mb-12">Everything you need to succeed</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
          <div className="rounded-xl p-8 shadow-lg transition hover:scale-105 animate-fade-in" style={{background: '#1e293b'}}>
            <div className="text-5xl mb-4">📝</div>
            <h3 className="text-2xl font-bold mb-3">Seamless Vendor Registration</h3>
            <p className="opacity-80 leading-relaxed">Local milk vendors can sign up effortlessly, listing their products and managing delivery schedules.</p>
          </div>
          <div className="rounded-xl p-8 shadow-lg transition hover:scale-105 animate-fade-in" style={{background: '#1e293b'}}>
            <div className="text-5xl mb-4">📍</div>
            <h3 className="text-2xl font-bold mb-3">Real-Time Order Tracking</h3>
            <p className="opacity-80 leading-relaxed">Customers can track their orders live until they reach their doorstep.</p>
          </div>
          <div className="rounded-xl p-8 shadow-lg transition hover:scale-105 animate-fade-in" style={{background: '#1e293b'}}>
            <div className="text-5xl mb-4">📅</div>
            <h3 className="text-2xl font-bold mb-3">Subscription Management</h3>
            <p className="opacity-80 leading-relaxed">Flexible subscription options for daily, weekly, or monthly milk deliveries.</p>
          </div>
          <div className="rounded-xl p-8 shadow-lg transition hover:scale-105 animate-fade-in" style={{background: '#1e293b'}}>
            <div className="text-5xl mb-4">💳</div>
            <h3 className="text-2xl font-bold mb-3">Secure Payments</h3>
            <p className="opacity-80 leading-relaxed">Reliable and secure payment gateways for hassle-free transactions.</p>
          </div>
          <div className="rounded-xl p-8 shadow-lg transition hover:scale-105 animate-fade-in" style={{background: '#1e293b'}}>
            <div className="text-5xl mb-4">🔔</div>
            <h3 className="text-2xl font-bold mb-3">Smart Notifications</h3>
            <p className="opacity-80 leading-relaxed">Receive alerts for upcoming deliveries, payment confirmations, and offers.</p>
          </div>
          <div className="rounded-xl p-8 shadow-lg transition hover:scale-105 animate-fade-in" style={{background: '#1e293b'}}>
            <div className="text-5xl mb-4">📊</div>
            <h3 className="text-2xl font-bold mb-3">Vendor Analytics</h3>
            <p className="opacity-80 leading-relaxed">Insights and analytics tools for vendors to track sales, deliveries, and customer feedback.</p>
          </div>
          </div>
        </section>

        
        <section className="py-24 max-w-7xl mx-auto px-6">
          <h2 className="text-5xl font-bold text-center mb-4">Our Products</h2>
          <p className="text-xl text-center opacity-80 mb-12">Choose the perfect plan for your needs</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
          <div className="rounded-xl p-8 shadow-xl transition hover:scale-105" style={{background: '#1e293b', borderTop: '3px solid #6366f1'}}>
            <h3 className="text-2xl font-bold mb-2">Basic Milk Delivery App</h3>
            <div className="text-4xl font-bold mb-4" style={{color: '#6366f1'}}>
              $99
            </div>
            <p className="opacity-80 mb-6">A starter package for small vendors to manage listings and deliveries.</p>
            <ul className="space-y-2 mb-6">
              <li className="flex items-center gap-2"><span>✓</span><span>Product listing</span></li><li className="flex items-center gap-2"><span>✓</span><span>Order management</span></li>
            </ul>
            <button className="w-full rounded-lg px-6 py-3 font-bold shadow-md hover:opacity-90 transition" style={{background: '#6366f1'}}>
              Get Started
            </button>
          </div>
          <div className="rounded-xl p-8 shadow-xl transition hover:scale-105" style={{background: '#1e293b', borderTop: '3px solid #6366f1'}}>
            <h3 className="text-2xl font-bold mb-2">Premium Vendor Package</h3>
            <div className="text-4xl font-bold mb-4" style={{color: '#6366f1'}}>
              $249
            </div>
            <p className="opacity-80 mb-6">Advanced features for medium-sized vendors looking to scale their operations.</p>
            <ul className="space-y-2 mb-6">
              <li className="flex items-center gap-2"><span>✓</span><span>Subscription management</span></li><li className="flex items-center gap-2"><span>✓</span><span>Real-time tracking</span></li>
            </ul>
            <button className="w-full rounded-lg px-6 py-3 font-bold shadow-md hover:opacity-90 transition" style={{background: '#6366f1'}}>
              Get Started
            </button>
          </div>
          <div className="rounded-xl p-8 shadow-xl transition hover:scale-105" style={{background: '#1e293b', borderTop: '3px solid #6366f1'}}>
            <h3 className="text-2xl font-bold mb-2">Enterprise Solution</h3>
            <div className="text-4xl font-bold mb-4" style={{color: '#6366f1'}}>
              $499
            </div>
            <p className="opacity-80 mb-6">A complete solution for large-scale milk vendors with extensive analytics and customer management tools.</p>
            <ul className="space-y-2 mb-6">
              <li className="flex items-center gap-2"><span>✓</span><span>Vendor analytics</span></li><li className="flex items-center gap-2"><span>✓</span><span>Multi-location support</span></li>
            </ul>
            <button className="w-full rounded-lg px-6 py-3 font-bold shadow-md hover:opacity-90 transition" style={{background: '#6366f1'}}>
              Get Started
            </button>
          </div>
          <div className="rounded-xl p-8 shadow-xl transition hover:scale-105" style={{background: '#1e293b', borderTop: '3px solid #6366f1'}}>
            <h3 className="text-2xl font-bold mb-2">Milk</h3>
            <div className="text-4xl font-bold mb-4" style={{color: '#6366f1'}}>
              8
            </div>
            <p className="opacity-80 mb-6">Fresh milk directly from farm</p>
            <ul className="space-y-2 mb-6">
              <li className="flex items-center gap-2"><span>✓</span><span>Feature 1</span></li><li className="flex items-center gap-2"><span>✓</span><span>Feature 2</span></li><li className="flex items-center gap-2"><span>✓</span><span>Feature 3</span></li>
            </ul>
            <button className="w-full rounded-lg px-6 py-3 font-bold shadow-md hover:opacity-90 transition" style={{background: '#6366f1'}}>
              Get Started
            </button>
          </div>
          </div>
        </section>
        
        <section className="py-24 max-w-6xl mx-auto px-6">
          <h2 className="text-5xl font-bold text-center mb-4">What Our Customers Say</h2>
          <p className="text-xl text-center opacity-80 mb-12">Don't just take our word for it</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
          <div className="rounded-xl p-8 shadow-lg" style={{background: '#1e293b'}}>
            <div className="flex gap-1 mb-4">
              <span style={{color: "#fbbf24"}}>★</span><span style={{color: "#fbbf24"}}>★</span><span style={{color: "#fbbf24"}}>★</span><span style={{color: "#fbbf24"}}>★</span><span style={{color: "#fbbf24"}}>★</span>
            </div>
            <p className="mb-6 italic text-lg">"Milkia has truly transformed how I buy milk for my family. The subscription feature is a lifesaver!"</p>
            <div className="font-bold text-lg">Jessica Brown</div>
            <div className="opacity-70">Mom & Customer</div>
          </div>
          <div className="rounded-xl p-8 shadow-lg" style={{background: '#1e293b'}}>
            <div className="flex gap-1 mb-4">
              <span style={{color: "#fbbf24"}}>★</span><span style={{color: "#fbbf24"}}>★</span><span style={{color: "#fbbf24"}}>★</span><span style={{color: "#fbbf24"}}>★</span><span style={{color: "#fbbf24"}}>★</span>
            </div>
            <p className="mb-6 italic text-lg">"Thanks to Milkia, my business has grown exponentially. The analytics tool is truly phenomenal."</p>
            <div className="font-bold text-lg">Robert Singh</div>
            <div className="opacity-70">Local Milk Vendor</div>
          </div>
          <div className="rounded-xl p-8 shadow-lg" style={{background: '#1e293b'}}>
            <div className="flex gap-1 mb-4">
              <span style={{color: "#fbbf24"}}>★</span><span style={{color: "#fbbf24"}}>★</span><span style={{color: "#fbbf24"}}>★</span><span style={{color: "#fbbf24"}}>★</span>
            </div>
            <p className="mb-6 italic text-lg">"I love waking up to fresh milk every morning without any hassle. Milkia makes it so easy!"</p>
            <div className="font-bold text-lg">Monica Patel</div>
            <div className="opacity-70">Working Professional</div>
          </div>
          </div>
        </section>
        
        <section className="py-24 max-w-4xl mx-auto px-6">
          <h2 className="text-5xl font-bold text-center mb-4">Frequently Asked Questions</h2>
          <p className="text-xl text-center opacity-80 mb-12">Everything you need to know</p>
          <div>
            
          <div className="rounded-xl p-6 mb-4 hover:shadow-lg transition" style={{background: '#1e293b'}}>
            <h3 className="font-bold text-xl mb-3" style={{color: '#6366f1'}}>
              How do I sign up as a vendor?
            </h3>
            <p className="opacity-80 leading-relaxed">Simply click on the 'Get Started' button, choose 'Vendor Registration,' and fill out the required details. After verification, you'll be ready to list your products.</p>
          </div>
          <div className="rounded-xl p-6 mb-4 hover:shadow-lg transition" style={{background: '#1e293b'}}>
            <h3 className="font-bold text-xl mb-3" style={{color: '#6366f1'}}>
              Can I track my orders?
            </h3>
            <p className="opacity-80 leading-relaxed">Yes, Milkia provides real-time order tracking. You can monitor your delivery's progress from the app.</p>
          </div>
          <div className="rounded-xl p-6 mb-4 hover:shadow-lg transition" style={{background: '#1e293b'}}>
            <h3 className="font-bold text-xl mb-3" style={{color: '#6366f1'}}>
              Is Milkia available in my city?
            </h3>
            <p className="opacity-80 leading-relaxed">Milkia is expanding rapidly. Check our services section or contact us to confirm availability in your area.</p>
          </div>
          <div className="rounded-xl p-6 mb-4 hover:shadow-lg transition" style={{background: '#1e293b'}}>
            <h3 className="font-bold text-xl mb-3" style={{color: '#6366f1'}}>
              What payment methods are supported?
            </h3>
            <p className="opacity-80 leading-relaxed">We support a variety of secure payment options including credit/debit cards, digital wallets, and net banking.</p>
          </div>
          <div className="rounded-xl p-6 mb-4 hover:shadow-lg transition" style={{background: '#1e293b'}}>
            <h3 className="font-bold text-xl mb-3" style={{color: '#6366f1'}}>
              What happens if I face an issue with my order?
            </h3>
            <p className="opacity-80 leading-relaxed">Milkia has a dedicated support team to assist you. Reach out via the help section in the app or contact our customer support.</p>
          </div>
          </div>
        </section>
        
        <section className="py-24 max-w-4xl mx-auto px-6">
          <div className="rounded-2xl p-16 text-center" style={{background: 'linear-gradient(135deg, #6366f1 0%, #ec4899 100%)'}}>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Get Started?</h2>
            <p className="text-xl mb-8 opacity-90">Join thousands of satisfied customers today</p>
            <button className="rounded-xl px-10 py-4 text-lg font-bold shadow-2xl hover:scale-105 transition" style={{background: 'white', color: '#6366f1'}}>
              Get Started
            </button>
          </div>
        </section>
      </main>

      <footer className="border-t py-12" style={{borderColor: '#334155'}}>
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="font-bold text-xl mb-4">Milkia</h3>
              <p className="opacity-70">Freshness every morning</p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Contact</h4>
              <p className="opacity-70">None</p>
              <p className="opacity-70">+1 (555) 123-4567</p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Follow Us</h4>
              <div className="flex gap-4">
                <a href="#" className="hover:opacity-70 transition">Twitter</a>
                <a href="#" className="hover:opacity-70 transition">LinkedIn</a>
                <a href="#" className="hover:opacity-70 transition">GitHub</a>
              </div>
            </div>
          </div>
          <div className="text-center pt-8 border-t opacity-60" style={{borderColor: '#334155'}}>
            <p>© 2024 Milkia • Built with AI</p>
          </div>
        </div>
      </footer>
    </div>
  );
}