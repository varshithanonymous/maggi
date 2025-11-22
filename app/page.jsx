"use client";
import React from 'react';

export default function Page() {
  const [showCookieConsent, setShowCookieConsent] = React.useState(false);
  
  React.useEffect(() => {
    const consent = localStorage.getItem('cookieConsent');
    if (!consent) {
      setTimeout(() => setShowCookieConsent(true), 1000);
    }
  }, []);
  
  const acceptCookies = () => {
    localStorage.setItem('cookieConsent', 'true');
    setShowCookieConsent(false);
  };
  const [scrolled, setScrolled] = React.useState(false);
  
  React.useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  return (
    <div className="min-h-screen">
      <nav className={`fixed top-0 w-full backdrop-blur-lg z-50 border-b transition-all duration-300 ${scrolled ? 'py-3 shadow-xl' : 'py-4'}`} style={{borderColor: '#334155', background: scrolled ? '#0f172aee' : '#0f172add'}}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">MyApp</h1>
          <div className="hidden md:flex gap-6 items-center">
            <a href="#features" className="hover:opacity-70 transition-all duration-300 hover:scale-110">Features</a>
            <a href="#products" className="hover:opacity-70 transition-all duration-300 hover:scale-110">Products</a>
            <a href="#faq" className="hover:opacity-70 transition-all duration-300 hover:scale-110">FAQ</a>
            <a href="#contact" className="hover:opacity-70 transition-all duration-300 hover:scale-110">Contact</a>
            <button className="rounded-lg px-6 py-2 font-semibold shadow-md hover:shadow-xl transition-all duration-300 transform hover:scale-105" style={{background: '#eab308'}}>
              Get Started
            </button>
          </div>
        </div>
      </nav>

      <main className="pt-20">
        <section className="text-center py-32 min-h-screen flex items-center justify-center relative overflow-hidden">
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full animate-pulse-slow" style={{background: `radial-gradient(circle, #eab308 0%, transparent 70%)`}}></div>
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full animate-pulse-slow" style={{background: `radial-gradient(circle, #ec4899 0%, transparent 70%)`}}></div>
          </div>
          <div className="max-w-6xl mx-auto px-6 relative z-10">
            <h1 className="text-6xl md:text-8xl font-bold mb-6 animate-fade-in bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">🌟 Build Stunning Websites with Maggi - Effortlessly!</h1>
            <p className="text-2xl md:text-4xl opacity-90 mb-10 max-w-4xl mx-auto leading-relaxed animate-slide-up">Transform your ideas into reality with AI-driven, personalized web solutions. Frief, fast, and flawless.</p>
            <div className="flex gap-6 justify-center flex-wrap animate-fade-in">
              <button className="rounded-xl px-12 py-6 text-xl font-bold shadow-2xl transition-all duration-300 transform hover:scale-110 hover:shadow-2xl" style={{background: '#eab308'}}>
                Get Started →
              </button>
              <button className="rounded-xl border-2 px-12 py-6 text-xl font-semibold hover:bg-white hover:bg-opacity-10 transition-all duration-300 transform hover:scale-105" style={{borderColor: '#334155'}}>
                Learn More
              </button>
            </div>
          </div>
        </section>

        
        <section className="py-20 max-w-6xl mx-auto px-6 animate-fade-in">
          <div className="rounded-2xl p-12 shadow-2xl" style={{background: 'linear-gradient(135deg, #eab308 0%, #ec4899 100%)'}}>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              
          <div className="text-center transform transition-all duration-300 hover:scale-110">
            <div className="text-6xl font-bold mb-2 bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent animate-pulse-slow">
              0
            </div>
            <div className="text-xl opacity-80"></div>
          </div>
          <div className="text-center transform transition-all duration-300 hover:scale-110">
            <div className="text-6xl font-bold mb-2 bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent animate-pulse-slow">
              0
            </div>
            <div className="text-xl opacity-80"></div>
          </div>
          <div className="text-center transform transition-all duration-300 hover:scale-110">
            <div className="text-6xl font-bold mb-2 bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent animate-pulse-slow">
              0
            </div>
            <div className="text-xl opacity-80"></div>
          </div>
          <div className="text-center transform transition-all duration-300 hover:scale-110">
            <div className="text-6xl font-bold mb-2 bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent animate-pulse-slow">
              0
            </div>
            <div className="text-xl opacity-80"></div>
          </div>
            </div>
          </div>
        </section>
        
        <section className="py-24 max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="animate-slide-up">
              <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">Why Choose Maggi?</h2>
              <p className="text-xl opacity-90 leading-relaxed mb-6">At Maggi, we simplify website creation with our cutting-edge, AI-powered tools. Whether you're a small business, a creator, or a tech-savvy entrepreneur, Maggi is your platform for crafting sleek, responsive websites in minutes. Save time, streamline processes, and let your site do the talking. Frief, easy, and effective!</p>
              
              
            </div>
            <div className="rounded-xl p-12 text-center animate-fade-in" style={{background: '#1e293b'}}>
              <div className="text-8xl mb-6 animate-pulse-slow">🚀</div>
              <h3 className="text-3xl font-bold">Innovation Driven</h3>
            </div>
          </div>
        </section>

        <section id="features" className="py-24 max-w-7xl mx-auto px-6">
          <h2 className="text-6xl font-bold text-center mb-4 bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">Features</h2>
          <p className="text-2xl text-center opacity-80 mb-12">Everything you need to succeed</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
          <div className="rounded-xl p-8 shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl animate-fade-in" style={{background: '#1e293b', borderTop: '3px solid #eab308'}}>
            <div className="text-5xl mb-4 animate-pulse-slow">✨</div>
            <h3 className="text-2xl font-bold mb-3">🚀 AI-Powered Automation</h3>
            <p className="opacity-80 leading-relaxed">Design and build stunning websites in minutes using our smart AI tools. No coding required!</p>
          </div>
          <div className="rounded-xl p-8 shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl animate-fade-in" style={{background: '#1e293b', borderTop: '3px solid #eab308'}}>
            <div className="text-5xl mb-4 animate-pulse-slow">✨</div>
            <h3 className="text-2xl font-bold mb-3">🎯 Personalized Templates</h3>
            <p className="opacity-80 leading-relaxed">Choose from an extensive library of templates tailored to your business needs.</p>
          </div>
          <div className="rounded-xl p-8 shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl animate-fade-in" style={{background: '#1e293b', borderTop: '3px solid #eab308'}}>
            <div className="text-5xl mb-4 animate-pulse-slow">✨</div>
            <h3 className="text-2xl font-bold mb-3">📱 Mobile-Optimized Designs</h3>
            <p className="opacity-80 leading-relaxed">Your website will look perfect on any device, ensuring a seamless user experience.</p>
          </div>
          <div className="rounded-xl p-8 shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl animate-fade-in" style={{background: '#1e293b', borderTop: '3px solid #eab308'}}>
            <div className="text-5xl mb-4 animate-pulse-slow">✨</div>
            <h3 className="text-2xl font-bold mb-3">📊 Analytics Dashboard</h3>
            <p className="opacity-80 leading-relaxed">Track visitors, leads, and conversions in real time with our integrated analytics tools.</p>
          </div>
          <div className="rounded-xl p-8 shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl animate-fade-in" style={{background: '#1e293b', borderTop: '3px solid #eab308'}}>
            <div className="text-5xl mb-4 animate-pulse-slow">✨</div>
            <h3 className="text-2xl font-bold mb-3">🤝 Multilingual Support</h3>
            <p className="opacity-80 leading-relaxed">Build websites in your preferred language with global audience reach.</p>
          </div>
          <div className="rounded-xl p-8 shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl animate-fade-in" style={{background: '#1e293b', borderTop: '3px solid #eab308'}}>
            <div className="text-5xl mb-4 animate-pulse-slow">✨</div>
            <h3 className="text-2xl font-bold mb-3">🔒 Top-notch Security</h3>
            <p className="opacity-80 leading-relaxed">Keep your site safe and secure with built-in SSL and data protection features.</p>
          </div>
          </div>
        </section>

        
        <section id="products" className="py-24 max-w-7xl mx-auto px-6">
          <h2 className="text-6xl font-bold text-center mb-4 bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">Our Products</h2>
          <p className="text-2xl text-center opacity-80 mb-12">Choose the perfect plan for your needs</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
          <div className="rounded-xl p-8 shadow-xl transition-all duration-300 hover:scale-105 hover:shadow-2xl animate-slide-up" style={{background: '#1e293b', borderTop: '4px solid #eab308'}}>
            <h3 className="text-2xl font-bold mb-2">Product</h3>
            <div className="text-5xl font-bold mb-4 bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
              $9/month
            </div>
            <p className="opacity-80 mb-6 text-lg">Description</p>
            <ul className="space-y-3 mb-6">
              <li className="flex items-center gap-2"><span className="text-green-400 text-xl">✓</span><span>1 Website</span></li><li className="flex items-center gap-2"><span className="text-green-400 text-xl">✓</span><span>Basic Templates</span></li><li className="flex items-center gap-2"><span className="text-green-400 text-xl">✓</span><span>500 Monthly Visitors</span></li><li className="flex items-center gap-2"><span className="text-green-400 text-xl">✓</span><span>Email Support</span></li>
            </ul>
            <button className="w-full rounded-lg px-6 py-4 font-bold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1" style={{background: '#eab308'}}>
              Get Started
            </button>
          </div>
          <div className="rounded-xl p-8 shadow-xl transition-all duration-300 hover:scale-105 hover:shadow-2xl animate-slide-up" style={{background: '#1e293b', borderTop: '4px solid #eab308'}}>
            <h3 className="text-2xl font-bold mb-2">Product</h3>
            <div className="text-5xl font-bold mb-4 bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
              $29/month
            </div>
            <p className="opacity-80 mb-6 text-lg">Description</p>
            <ul className="space-y-3 mb-6">
              <li className="flex items-center gap-2"><span className="text-green-400 text-xl">✓</span><span>3 Websites</span></li><li className="flex items-center gap-2"><span className="text-green-400 text-xl">✓</span><span>Premium Templates</span></li><li className="flex items-center gap-2"><span className="text-green-400 text-xl">✓</span><span>5,000 Monthly Visitors</span></li><li className="flex items-center gap-2"><span className="text-green-400 text-xl">✓</span><span>Priority Support</span></li><li className="flex items-center gap-2"><span className="text-green-400 text-xl">✓</span><span>Analytics Dashboard</span></li>
            </ul>
            <button className="w-full rounded-lg px-6 py-4 font-bold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1" style={{background: '#eab308'}}>
              Get Started
            </button>
          </div>
          <div className="rounded-xl p-8 shadow-xl transition-all duration-300 hover:scale-105 hover:shadow-2xl animate-slide-up" style={{background: '#1e293b', borderTop: '4px solid #eab308'}}>
            <h3 className="text-2xl font-bold mb-2">Product</h3>
            <div className="text-5xl font-bold mb-4 bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
              $99/month
            </div>
            <p className="opacity-80 mb-6 text-lg">Description</p>
            <ul className="space-y-3 mb-6">
              <li className="flex items-center gap-2"><span className="text-green-400 text-xl">✓</span><span>Unlimited Websites</span></li><li className="flex items-center gap-2"><span className="text-green-400 text-xl">✓</span><span>Custom Design Assistance</span></li><li className="flex items-center gap-2"><span className="text-green-400 text-xl">✓</span><span>Unlimited Visitors</span></li><li className="flex items-center gap-2"><span className="text-green-400 text-xl">✓</span><span>24/7 Dedicated Support</span></li><li className="flex items-center gap-2"><span className="text-green-400 text-xl">✓</span><span>Advanced Analytics & Reports</span></li>
            </ul>
            <button className="w-full rounded-lg px-6 py-4 font-bold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1" style={{background: '#eab308'}}>
              Get Started
            </button>
          </div>
          </div>
        </section>
        
        <section className="py-24 max-w-6xl mx-auto px-6">
          <h2 className="text-6xl font-bold text-center mb-4">What Our Customers Say</h2>
          <p className="text-2xl text-center opacity-80 mb-12">Don't just take our word for it</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
          <div className="rounded-xl p-8 shadow-lg transition-all duration-300 hover:shadow-2xl animate-fade-in" style={{background: '#1e293b'}}>
            <div className="flex gap-1 mb-4">
              <span className="text-2xl" style={{color: "#fbbf24"}}>★</span><span className="text-2xl" style={{color: "#fbbf24"}}>★</span><span className="text-2xl" style={{color: "#fbbf24"}}>★</span><span className="text-2xl" style={{color: "#fbbf24"}}>★</span><span className="text-2xl" style={{color: "#fbbf24"}}>★</span>
            </div>
            <p className="mb-6 italic text-lg leading-relaxed">""</p>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full flex items-center justify-center text-2xl" style={{background: '#eab308'}}>S</div>
              <div>
                <div className="font-bold text-lg">Sophia L.</div>
                <div className="opacity-70">Small Business Owner</div>
              </div>
            </div>
          </div>
          <div className="rounded-xl p-8 shadow-lg transition-all duration-300 hover:shadow-2xl animate-fade-in" style={{background: '#1e293b'}}>
            <div className="flex gap-1 mb-4">
              <span className="text-2xl" style={{color: "#fbbf24"}}>★</span><span className="text-2xl" style={{color: "#fbbf24"}}>★</span><span className="text-2xl" style={{color: "#fbbf24"}}>★</span><span className="text-2xl" style={{color: "#fbbf24"}}>★</span><span className="text-2xl" style={{color: "#fbbf24"}}>★</span>
            </div>
            <p className="mb-6 italic text-lg leading-relaxed">""</p>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full flex items-center justify-center text-2xl" style={{background: '#eab308'}}>J</div>
              <div>
                <div className="font-bold text-lg">Jake P.</div>
                <div className="opacity-70">Freelance Designer</div>
              </div>
            </div>
          </div>
          <div className="rounded-xl p-8 shadow-lg transition-all duration-300 hover:shadow-2xl animate-fade-in" style={{background: '#1e293b'}}>
            <div className="flex gap-1 mb-4">
              <span className="text-2xl" style={{color: "#fbbf24"}}>★</span><span className="text-2xl" style={{color: "#fbbf24"}}>★</span><span className="text-2xl" style={{color: "#fbbf24"}}>★</span><span className="text-2xl" style={{color: "#fbbf24"}}>★</span><span className="text-2xl" style={{color: "#fbbf24"}}>★</span>
            </div>
            <p className="mb-6 italic text-lg leading-relaxed">""</p>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full flex items-center justify-center text-2xl" style={{background: '#eab308'}}>A</div>
              <div>
                <div className="font-bold text-lg">Amara K.</div>
                <div className="opacity-70">Tech Startup Founder</div>
              </div>
            </div>
          </div>
          </div>
        </section>
        
        <section id="faq" className="py-24 max-w-4xl mx-auto px-6">
          <h2 className="text-6xl font-bold text-center mb-4">Frequently Asked Questions</h2>
          <p className="text-2xl text-center opacity-80 mb-12">Everything you need to know</p>
          <div>
            
          <details className="rounded-xl p-6 mb-4 cursor-pointer transition-all duration-300 hover:shadow-lg group" style={{background: '#1e293b'}}>
            <summary className="font-bold text-xl list-none flex justify-between items-center" style={{color: '#eab308'}}> 
              <span>Is Maggi suitable for beginners?</span>
              <span className="transform group-open:rotate-180 transition-transform duration-300 text-2xl">▼</span>
            </summary>
            <p className="opacity-80 leading-relaxed mt-4 text-lg">Absolutely! Maggi is built for everyone, regardless of technical expertise. Our intuitive drag-and-drop editor and AI tools make it easy for anyone to create a website.</p>
          </details>
          <details className="rounded-xl p-6 mb-4 cursor-pointer transition-all duration-300 hover:shadow-lg group" style={{background: '#1e293b'}}>
            <summary className="font-bold text-xl list-none flex justify-between items-center" style={{color: '#eab308'}}> 
              <span>Can I use my own domain with Maggi?</span>
              <span className="transform group-open:rotate-180 transition-transform duration-300 text-2xl">▼</span>
            </summary>
            <p className="opacity-80 leading-relaxed mt-4 text-lg">Yes, you can connect your custom domain to your Maggi website with ease. We also offer domain purchasing options.</p>
          </details>
          <details className="rounded-xl p-6 mb-4 cursor-pointer transition-all duration-300 hover:shadow-lg group" style={{background: '#1e293b'}}>
            <summary className="font-bold text-xl list-none flex justify-between items-center" style={{color: '#eab308'}}> 
              <span>Is my website mobile-friendly?</span>
              <span className="transform group-open:rotate-180 transition-transform duration-300 text-2xl">▼</span>
            </summary>
            <p className="opacity-80 leading-relaxed mt-4 text-lg">Definitely! All Maggi websites are automatically optimized for mobile, desktop, and tablet views.</p>
          </details>
          <details className="rounded-xl p-6 mb-4 cursor-pointer transition-all duration-300 hover:shadow-lg group" style={{background: '#1e293b'}}>
            <summary className="font-bold text-xl list-none flex justify-between items-center" style={{color: '#eab308'}}> 
              <span>Do you provide customer support?</span>
              <span className="transform group-open:rotate-180 transition-transform duration-300 text-2xl">▼</span>
            </summary>
            <p className="opacity-80 leading-relaxed mt-4 text-lg">Yes, our dedicated support team is available 24/7 to assist you with any queries or issues you may face.</p>
          </details>
          <details className="rounded-xl p-6 mb-4 cursor-pointer transition-all duration-300 hover:shadow-lg group" style={{background: '#1e293b'}}>
            <summary className="font-bold text-xl list-none flex justify-between items-center" style={{color: '#eab308'}}> 
              <span>Can I cancel my subscription anytime?</span>
              <span className="transform group-open:rotate-180 transition-transform duration-300 text-2xl">▼</span>
            </summary>
            <p className="opacity-80 leading-relaxed mt-4 text-lg">Yes, you can cancel your subscription at any time. There are no long-term contracts or hidden fees.</p>
          </details>
          <details className="rounded-xl p-6 mb-4 cursor-pointer transition-all duration-300 hover:shadow-lg group" style={{background: '#1e293b'}}>
            <summary className="font-bold text-xl list-none flex justify-between items-center" style={{color: '#eab308'}}> 
              <span>What makes Maggi different from other website builders?</span>
              <span className="transform group-open:rotate-180 transition-transform duration-300 text-2xl">▼</span>
            </summary>
            <p className="opacity-80 leading-relaxed mt-4 text-lg">Maggi combines AI-powered automation, personalization, and an easy-to-use interface, making website creation faster and more efficient than ever before.</p>
          </details>
          </div>
        </section>
        
        <section id="contact" className="py-24 max-w-4xl mx-auto px-6">
          <h2 className="text-6xl font-bold text-center mb-4">Get In Touch</h2>
          <p className="text-2xl text-center opacity-80 mb-12">We'd love to hear from you</p>
          <div className="rounded-2xl p-12 shadow-2xl" style={{background: '#1e293b'}}>
            <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); alert('Form submitted! Configure Supabase to save submissions.'); }}>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block mb-2 font-semibold text-lg">Name</label>
                  <input type="text" className="w-full rounded-lg px-4 py-3 bg-black bg-opacity-30 border focus:border-2 focus:outline-none transition-all" style={{borderColor: '#334155'}} placeholder="Your name" />
                </div>
                <div>
                  <label className="block mb-2 font-semibold text-lg">Email</label>
                  <input type="email" className="w-full rounded-lg px-4 py-3 bg-black bg-opacity-30 border focus:border-2 focus:outline-none transition-all" style={{borderColor: '#334155'}} placeholder="your@email.com" />
                </div>
              </div>
              <div>
                <label className="block mb-2 font-semibold text-lg">Message</label>
                <textarea rows="5" className="w-full rounded-lg px-4 py-3 bg-black bg-opacity-30 border focus:border-2 focus:outline-none transition-all" style={{borderColor: '#334155'}} placeholder="Your message..."></textarea>
              </div>
              <button type="submit" className="w-full rounded-lg px-8 py-4 text-lg font-bold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1" style={{background: '#eab308'}}>
                Send Message
              </button>
            </form>
          </div>
        </section>
        
        <section className="py-24 max-w-4xl mx-auto px-6">
          <div className="rounded-2xl p-16 text-center shadow-2xl animate-slide-up" style={{background: 'linear-gradient(135deg, #eab308 0%, #ec4899 100%)'}}>
            <h2 className="text-5xl md:text-6xl font-bold mb-6">Ready to Get Started?</h2>
            <p className="text-2xl mb-8 opacity-90">Join thousands of satisfied customers today</p>
            <div className="flex gap-4 justify-center flex-wrap">
              <button className="rounded-xl px-10 py-5 text-xl font-bold shadow-2xl transition-all duration-300 transform hover:scale-110" style={{background: 'white', color: '#eab308'}}>
                Get Started Now
              </button>
              <button className="rounded-xl px-10 py-5 text-xl font-bold border-2 border-white hover:bg-white hover:bg-opacity-20 transition-all duration-300 transform hover:scale-105">
                Learn More
              </button>
            </div>
          </div>
        </section>
      </main>
      
      {showCookieConsent && (
        <div className="fixed bottom-0 left-0 right-0 z-50 p-6 animate-slide-up shadow-2xl" style={{background: '#1e293b', borderTop: '2px solid #eab308'}}>
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-base opacity-90">
              🍪 We use cookies to enhance your experience. By continuing to visit this site you agree to our use of cookies.
            </p>
            <div className="flex gap-3">
              <button onClick={acceptCookies} className="rounded-lg px-8 py-3 font-semibold hover:opacity-90 transition-all duration-300 transform hover:scale-105" style={{background: '#eab308'}}>
                Accept
              </button>
              <button onClick={acceptCookies} className="rounded-lg px-8 py-3 font-semibold border hover:bg-white hover:bg-opacity-10 transition-all duration-300" style={{borderColor: '#334155'}}>
                Decline
              </button>
            </div>
          </div>
        </div>
      )}

      <footer className="border-t py-12" style={{borderColor: '#334155'}}>
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="font-bold text-2xl mb-4 bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">MyApp</h3>
              <p className="opacity-70 text-lg">Built with AI</p>
            </div>
            <div>
              <h4 className="font-bold text-xl mb-4">Contact</h4>
              <p className="opacity-70 mb-2">contact@myapp.com</p>
              <p className="opacity-70"></p>
            </div>
            <div>
              <h4 className="font-bold text-xl mb-4">Follow Us</h4>
              <div className="flex gap-4">
                <a href="#" className="hover:opacity-70 transition-all duration-300 hover:scale-110">Twitter</a>
                <a href="#" className="hover:opacity-70 transition-all duration-300 hover:scale-110">LinkedIn</a>
                <a href="#" className="hover:opacity-70 transition-all duration-300 hover:scale-110">GitHub</a>
              </div>
            </div>
          </div>
          <div className="text-center pt-8 border-t opacity-60" style={{borderColor: '#334155'}}>
            <p className="text-lg">© 2024 MyApp • Built with AI</p>
          </div>
        </div>
      </footer>
    </div>
  );
}