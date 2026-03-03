'use client';

import { 
  Fuel, 
  Wrench, 
  Battery, 
  ShoppingBag, 
  AlertTriangle, 
  Calendar, 
  MapPin, 
  Phone,
  MessageCircle,
  ChevronRight,
  Clock,
  ShieldCheck,
  ArrowRight,
  Star
} from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function Home() {
  const services = [
    {
      id: 'fuel',
      title: 'Fuel Delivery',
      description: 'Running low? We deliver petrol or diesel directly to your vehicle.',
      icon: <Fuel className="w-8 h-8 text-red-600" />,
      color: 'bg-red-50',
      image: 'https://images.unsplash.com/photo-1565043666747-69f6646db940?q=80&w=800',
      href: '/services/fuel',
      delay: 0.1
    },
    {
      id: 'mechanic',
      title: 'Roadside Mechanic',
      description: 'Expert mechanics for flat tyres, jumpstarts, and minor repairs.',
      icon: <Wrench className="w-8 h-8 text-yellow-600" />,
      color: 'bg-yellow-50',
      image: 'https://images.unsplash.com/photo-1486006396193-471cf6a5f160?q=80&w=800',
      href: '/services/mechanic',
      delay: 0.2
    },
    {
      id: 'ev-battery',
      title: 'EV Battery Swap',
      description: 'Instant battery swap or mobile charging for electric vehicles.',
      icon: <Battery className="w-8 h-8 text-green-600" />,
      color: 'bg-green-50',
      image: 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?q=80&w=800',
      href: '/services/ev-battery',
      delay: 0.3
    },
    {
      id: 'retail',
      title: 'Auto Parts Shop',
      description: 'Premium tyres, batteries, and genuine spare parts.',
      icon: <ShoppingBag className="w-8 h-8 text-red-600" />,
      color: 'bg-red-50',
      image: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?q=80&w=800',
      href: '/shop',
      delay: 0.4
    },
    {
      id: 'emergency',
      title: 'Emergency Help',
      description: '24/7 towing and traffic-based emergency assistance.',
      icon: <AlertTriangle className="w-8 h-8 text-yellow-600" />,
      color: 'bg-yellow-50',
      image: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?q=80&w=800',
      href: '/services/emergency',
      delay: 0.5
    },
    {
      id: 'booking',
      title: 'Service Booking',
      description: 'Schedule professional maintenance at our nearest branch.',
      icon: <Calendar className="w-8 h-8 text-slate-600" />,
      color: 'bg-slate-50',
      image: 'https://images.unsplash.com/photo-1632733711679-5292d6863f12?q=80&w=800',
      href: '/booking',
      delay: 0.6
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1
    }
  };

  return (
    <div className="flex flex-col min-h-screen selection:bg-yellow-200 selection:text-red-900">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-yellow-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <motion.div 
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="flex items-center gap-3"
          >
            <div className="bg-red-600 p-2 rounded-xl shadow-lg shadow-red-200">
              <Wrench className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-black tracking-tighter text-slate-900">BIG DADDY'S <span className="text-red-600">AUTO</span></span>
          </motion.div>
          
          <nav className="hidden lg:flex items-center gap-10 text-sm font-bold text-slate-600 uppercase tracking-widest">
            <Link href="/services" className="hover:text-red-600 transition-colors">Services</Link>
            <Link href="/shop" className="hover:text-red-600 transition-colors">Shop</Link>
            <Link href="/tracking" className="hover:text-red-600 transition-colors">Track</Link>
            <Link href="/contact" className="hover:text-red-600 transition-colors">Contact</Link>
          </nav>

          <motion.div 
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="flex items-center gap-6"
          >
            <a 
              href="https://wa.me/254792045455" 
              target="_blank" 
              rel="noopener noreferrer"
              className="hidden sm:flex items-center gap-2 text-green-600 font-bold text-sm hover:scale-105 transition-transform"
            >
              <div className="bg-green-100 p-2 rounded-full">
                <MessageCircle className="w-5 h-5" />
              </div>
              <span>0792 045 455</span>
            </a>
            <Link href="/login" className="btn-primary py-2.5 px-6 text-sm">
              Sign In
            </Link>
          </motion.div>
        </div>
      </header>

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative min-h-[85vh] flex items-center bg-red-950 overflow-hidden">
          {/* Animated Background Elements */}
          <div className="absolute inset-0 overflow-hidden">
            <motion.div 
              animate={{ 
                scale: [1, 1.2, 1],
                rotate: [0, 5, 0],
              }}
              transition={{ duration: 20, repeat: Infinity }}
              className="absolute -top-1/4 -right-1/4 w-1/2 h-1/2 bg-red-600/20 blur-[120px] rounded-full" 
            />
            <motion.div 
              animate={{ 
                scale: [1, 1.3, 1],
                rotate: [0, -5, 0],
              }}
              transition={{ duration: 15, repeat: Infinity, delay: 2 }}
              className="absolute -bottom-1/4 -left-1/4 w-1/2 h-1/2 bg-yellow-600/10 blur-[120px] rounded-full" 
            />
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=2000')] bg-cover bg-center opacity-40 mix-blend-overlay" />
          </div>
          
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
            <div className="max-w-3xl">
              <motion.div
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6 }}
              >
                <span className="inline-block py-1 px-4 rounded-full bg-yellow-400/20 border border-yellow-400/30 text-yellow-400 text-sm font-bold mb-6 tracking-widest uppercase">
                  Kenya's #1 Auto Network
                </span>
                <h1 className="text-5xl md:text-8xl font-black text-white mb-8 leading-[0.9] tracking-tighter">
                  WE KEEP YOU <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-red-500">MOVING.</span>
                </h1>
                <p className="text-xl md:text-2xl text-red-100/80 mb-12 leading-relaxed max-w-xl">
                  On-demand fuel, expert mechanics, and EV support. Professional automotive care delivered to your exact location.
                </p>
                <div className="flex flex-col sm:flex-row gap-6">
                  <motion.button 
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="btn-primary text-lg px-10 py-5"
                  >
                    Request Help Now
                    <ArrowRight className="w-6 h-6" />
                  </motion.button>
                  <motion.button 
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="btn-secondary text-lg px-10 py-5"
                  >
                    Browse Shop
                  </motion.button>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Trust Bar */}
        <section className="bg-yellow-50 py-12 border-b border-yellow-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
              {[
                { icon: <Clock />, label: "Avg. Arrival", value: "25 Mins" },
                { icon: <MapPin />, label: "Coverage", value: "Nationwide" },
                { icon: <ShieldCheck />, label: "Certified", value: "Expert Agents" },
                { icon: <Star className="fill-red-600 text-red-600" />, label: "Rating", value: "4.9/5.0" }
              ].map((stat, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex flex-col items-center md:items-start gap-2"
                >
                  <div className="text-red-600 mb-1">{stat.icon}</div>
                  <p className="text-xs font-bold text-red-900/40 uppercase tracking-widest">{stat.label}</p>
                  <p className="text-xl font-black text-red-900">{stat.value}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Services Grid */}
        <section className="py-32 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
              <div className="max-w-2xl">
                <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-6 tracking-tight">
                  PREMIUM SERVICES <br />
                  <span className="text-red-600">FOR EVERY DRIVER.</span>
                </h2>
                <p className="text-lg text-slate-600">
                  From emergency roadside assistance to scheduled maintenance, we've built the infrastructure to handle all your automotive needs.
                </p>
              </div>
              <Link href="/services" className="group flex items-center gap-2 font-bold text-red-600 hover:gap-4 transition-all">
                VIEW ALL SERVICES <ArrowRight className="w-5 h-5" />
              </Link>
            </div>

            <motion.div 
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {services.map((service) => (
                <motion.div key={service.id} variants={itemVariants}>
                  <Link href={service.href} className="card group block h-full overflow-hidden p-0">
                    <div className="h-48 w-full overflow-hidden">
                      <img 
                        src={service.image} 
                        alt={service.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                    </div>
                    <div className="p-8">
                      <div className={`${service.color} w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:rotate-6 transition-transform duration-500`}>
                        {service.icon}
                      </div>
                      <h3 className="text-2xl font-black text-slate-900 mb-4">{service.title}</h3>
                      <p className="text-slate-600 mb-8 leading-relaxed">
                        {service.description}
                      </p>
                      <div className="flex items-center text-red-600 font-bold uppercase tracking-widest text-sm">
                        Get Started
                        <ChevronRight className="w-4 h-4 ml-2 group-hover:translate-x-2 transition-transform" />
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-32 relative overflow-hidden">
          <div className="absolute inset-0 bg-red-600" />
          <motion.div 
            animate={{ 
              scale: [1, 1.1, 1],
              opacity: [0.3, 0.5, 0.3]
            }}
            transition={{ duration: 10, repeat: Infinity }}
            className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-yellow-400/20 to-transparent" 
          />
          
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl md:text-6xl font-black text-white mb-8 tracking-tight">
              STUCK ON THE ROAD?
            </h2>
            <p className="text-xl md:text-2xl text-red-100 mb-12 max-w-2xl mx-auto font-medium">
              Our dispatch engine is ready. One tap and help is on the way to your exact GPS coordinates.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-8">
              <motion.a 
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
                href="tel:0792045455" 
                className="bg-yellow-400 text-red-900 px-12 py-6 rounded-2xl font-black text-xl flex items-center justify-center gap-4 shadow-2xl shadow-red-900/20"
              >
                <Phone className="w-7 h-7" />
                0792 045 455
              </motion.a>
              <motion.a 
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
                href="https://wa.me/254792045455" 
                className="bg-green-500 text-white px-12 py-6 rounded-2xl font-black text-xl flex items-center justify-center gap-4 shadow-2xl shadow-green-900/20 hover:bg-green-600 transition-colors"
              >
                <MessageCircle className="w-7 h-7" />
                WHATSAPP US
              </motion.a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-slate-950 text-slate-400 py-24 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-20 mb-20">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-3 text-white mb-8">
                <div className="bg-blue-600 p-1.5 rounded-lg">
                  <Wrench className="w-6 h-6" />
                </div>
                <span className="text-2xl font-black tracking-tighter">BIG DADDY'S AUTO</span>
              </div>
              <p className="max-w-md text-lg leading-relaxed mb-10">
                Kenya's premier automotive on-demand infrastructure platform. We're redefining roadside assistance through technology and a nationwide branch network.
              </p>
              <div className="flex gap-6">
                {/* Social Links */}
              </div>
            </div>
            <div>
              <h4 className="text-white font-black uppercase tracking-widest text-sm mb-8">Quick Links</h4>
              <ul className="space-y-5 text-base">
                <li><Link href="/about" className="hover:text-white transition-colors">Our Story</Link></li>
                <li><Link href="/services" className="hover:text-white transition-colors">All Services</Link></li>
                <li><Link href="/shop" className="hover:text-white transition-colors">Retail Shop</Link></li>
                <li><Link href="/careers" className="hover:text-white transition-colors">Join as Agent</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-black uppercase tracking-widest text-sm mb-8">Contact</h4>
              <ul className="space-y-5 text-base">
                <li className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center">
                    <Phone className="w-5 h-5 text-blue-500" />
                  </div>
                  0792 045 455
                </li>
                <li className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center">
                    <MessageCircle className="w-5 h-5 text-green-500" />
                  </div>
                  WhatsApp Support
                </li>
                <li className="text-slate-500">
                  hanameelk21@gmail.com
                </li>
              </ul>
            </div>
          </div>
          <div className="pt-12 border-t border-white/5 text-sm font-medium flex flex-col md:flex-row justify-between items-center gap-6">
            <p>© {new Date().getFullYear()} BIG DADDY'S AUTO. ALL RIGHTS RESERVED.</p>
            <div className="flex gap-10">
              <Link href="/privacy" className="hover:text-white">Privacy Policy</Link>
              <Link href="/terms" className="hover:text-white">Terms of Service</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
