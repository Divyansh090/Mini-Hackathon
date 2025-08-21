"use client";
import { useState, useEffect } from "react";
import { Phone, ShieldCheck, AlertTriangle, MapPin, Users, Settings, Menu, X, Heart, Star } from "lucide-react";

export default function PremiumSafeHer() {
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('home');
  const [sosPressed, setSosPressed] = useState(false);

  // Update time every second
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  async function handleSOS() {
    if (loading) return;
    
    setLoading(true);
    setSosPressed(true);
    setMsg(null);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      setMsg("🚨 Emergency services contacted! Help is on the way.");
    } catch (err) {
      setMsg("❌ Connection failed. Please try again or call 112 directly.");
    } finally {
      setLoading(false);
      setTimeout(() => setSosPressed(false), 3000);
    }
  }

  const features = [
    {
      icon: Phone,
      title: "Instant Emergency Call",
      description: "Connect to emergency services in under 2 seconds with our optimized calling system.",
      color: "text-red-500",
      bgColor: "bg-red-950"
    },
    {
      icon: MapPin,
      title: "Live Location Sharing",
      description: "Automatically share your real-time location with trusted contacts and authorities.",
      color: "text-red-400",
      bgColor: "bg-gray-900"
    },
    {
      icon: Users,
      title: "Guardian Network",
      description: "Build your safety circle with family and friends who receive instant alerts.",
      color: "text-red-600",
      bgColor: "bg-red-950"
    },
    {
      icon: ShieldCheck,
      title: "Smart Detection",
      description: "AI-powered threat detection analyzes your environment for potential risks.",
      color: "text-red-500",
      bgColor: "bg-gray-900"
    },
    {
      icon: AlertTriangle,
      title: "Discrete Alerts",
      description: "Send silent distress signals without attracting unwanted attention.",
      color: "text-red-400",
      bgColor: "bg-red-950"
    },
    {
      icon: Heart,
      title: "Wellness Check",
      description: "Regular check-ins with your safety network to ensure continuous protection.",
      color: "text-red-600",
      bgColor: "bg-gray-900"
    }
  ];

  const testimonials = [
    { name: "Sarah M.", rating: 5, text: "SafeHer gave me the confidence to walk home alone at night." },
    { name: "Priya K.", rating: 5, text: "The instant response saved me during a dangerous situation." },
    { name: "Emma L.", rating: 5, text: "My family feels secure knowing I have this protection." }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-red-900 to-black text-white overflow-x-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-red-600 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-red-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse" style={{animationDelay: '2s'}}></div>
        <div className="absolute top-40 left-40 w-80 h-80 bg-red-700 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse" style={{animationDelay: '4s'}}></div>
      </div>

      {/* Header */}
      <header className="relative z-50 backdrop-blur-md bg-black/20 border-b border-white/10 sticky top-0">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-gradient-to-r from-red-600 to-red-800 rounded-xl flex items-center justify-center">
                <ShieldCheck className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-red-400 to-red-600 bg-clip-text text-transparent">
                  SafeHer Premium
                </h1>
                <p className="text-xs text-gray-400">Advanced Women's Safety Platform</p>
              </div>
            </div>

            <div className="hidden md:flex items-center space-x-8">
              <div className="text-sm text-gray-300">
                <div className="font-medium">{currentTime.toLocaleDateString()}</div>
                <div className="text-xs text-gray-400">{currentTime.toLocaleTimeString()}</div>
              </div>
              <button className="p-2 rounded-xl bg-white/10 hover:bg-white/20 transition-all">
                <Settings className="w-5 h-5" />
              </button>
            </div>

            <button 
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden p-2 rounded-xl bg-white/10"
            >
              {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10">
        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-6 py-16">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white via-red-200 to-red-300 bg-clip-text text-transparent">
              Your Safety,<br />Our Priority
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
              Advanced AI-powered protection system designed specifically for women's safety. 
              Get instant help when you need it most.
            </p>
          </div>

          {/* Emergency Button Section */}
          <div className="flex justify-center mb-20">
            <div className="relative">
              {/* Ripple Effect */}
              {(loading || sosPressed) && (
                <div className="absolute inset-0 rounded-full animate-ping">
                  <div className="w-full h-full rounded-full bg-red-400 opacity-30"></div>
                </div>
              )}
              
              {/* Main SOS Button */}
              <button
                onClick={handleSOS}
                disabled={loading}
                className={`
                  relative w-72 h-72 rounded-full font-bold text-2xl
                  transition-all duration-300 transform
                  ${loading 
                    ? 'bg-gradient-to-r from-red-700 to-red-900 scale-95' 
                    : 'bg-gradient-to-r from-red-600 to-red-800 hover:scale-105 hover:shadow-2xl hover:shadow-red-500/30'
                  }
                  shadow-2xl border-4 border-white/20
                  focus:outline-none focus:ring-8 focus:ring-red-400/50
                  active:scale-90
                `}
              >
                <div className="flex flex-col items-center justify-center space-y-2">
                  {loading ? (
                    <>
                      <div className="w-8 h-8 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span className="text-lg">Connecting...</span>
                    </>
                  ) : (
                    <>
                      <span className="text-4xl">🚨</span>
                      <span className="text-xl">EMERGENCY</span>
                      <span className="text-sm opacity-80">Hold for 2 seconds</span>
                    </>
                  )}
                </div>
              </button>
            </div>
          </div>

          {/* Status Message */}
          {msg && (
            <div className={`
              max-w-md mx-auto p-6 rounded-2xl text-center font-semibold text-lg
              ${msg.startsWith("🚨") 
                ? "bg-green-500/20 border-2 border-green-400/50 text-green-300" 
                : "bg-red-500/20 border-2 border-red-400/50 text-red-300"
              }
              animate-pulse
            `}>
              {msg}
            </div>
          )}
        </section>

        {/* Features Grid */}
        <section className="max-w-7xl mx-auto px-6 py-20">
          <div className="text-center mb-16">
            <h3 className="text-3xl md:text-4xl font-bold mb-4">Premium Protection Features</h3>
            <p className="text-gray-400 text-lg">Advanced technology meets intuitive design</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="group relative p-8 rounded-3xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-white/20 transition-all duration-500 hover:transform hover:scale-105"
                >
                  <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  
                  <div className={`w-16 h-16 ${feature.bgColor} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                    <Icon className={`w-8 h-8 ${feature.color}`} />
                  </div>
                  
                  <h4 className="text-xl font-bold mb-4 text-white">{feature.title}</h4>
                  <p className="text-gray-400 leading-relaxed">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Statistics */}
        <section className="max-w-7xl mx-auto px-6 py-20">
          <div className="bg-gradient-to-r from-red-900/50 to-black/80 rounded-3xl p-12 backdrop-blur-sm border border-red-800/30">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-4xl font-bold text-red-400 mb-2">50K+</div>
                <div className="text-gray-300">Women Protected</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-red-300 mb-2">2.3s</div>
                <div className="text-gray-300">Average Response</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-red-500 mb-2">99.9%</div>
                <div className="text-gray-300">Uptime Guarantee</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-red-600 mb-2">24/7</div>
                <div className="text-gray-300">Support Available</div>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="max-w-7xl mx-auto px-6 py-20">
          <div className="text-center mb-16">
            <h3 className="text-3xl md:text-4xl font-bold mb-4">Trusted by Women Worldwide</h3>
            <p className="text-gray-400 text-lg">Real stories from our community</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="p-8 rounded-3xl bg-white/5 backdrop-blur-sm border border-white/10">
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-300 mb-6 italic">"{testimonial.text}"</p>
                <p className="text-red-400 font-semibold">- {testimonial.name}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="max-w-7xl mx-auto px-6 py-20 text-center">
          <div className="bg-gradient-to-r from-red-900/30 to-black/60 rounded-3xl p-12 backdrop-blur-sm border border-red-800/30">
            <h3 className="text-3xl md:text-4xl font-bold mb-6">Ready to Feel Safer?</h3>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Join thousands of women who trust SafeHer Premium for their safety and peace of mind.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-4 bg-gradient-to-r from-red-600 to-red-800 rounded-full font-semibold text-lg hover:shadow-lg hover:shadow-red-500/30 transition-all hover:scale-105">
                Get Premium Access
              </button>
              <button className="px-8 py-4 border-2 border-red-600/50 rounded-full font-semibold text-lg hover:bg-red-900/30 transition-all">
                Learn More
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10 bg-black/20 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center space-x-4 mb-6 md:mb-0">
              <div className="w-10 h-10 bg-gradient-to-r from-red-600 to-red-800 rounded-xl flex items-center justify-center">
                <ShieldCheck className="w-6 h-6 text-white" />
              </div>
              <div>
                <div className="font-bold text-lg">SafeHer Premium</div>
                <div className="text-sm text-gray-400">Empowering Women's Safety</div>
              </div>
            </div>
            
            <div className="text-center text-gray-400">
              <p>&copy; {new Date().getFullYear()} SafeHer Premium. All rights reserved.</p>
              <p className="text-sm mt-1">Protected by enterprise-grade security</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}