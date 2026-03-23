'use client';

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import Image from 'next/image';
import Link from 'next/link';
import { Phone, MessageCircle, MapPin, Droplet, Pipe, Waves } from 'lucide-react';

export default function Home() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Sticky Floating Buttons */}
      <div className="fixed bottom-6 right-6 flex flex-col gap-3 z-50">
        <Link
          href="tel:+919427518409"
          className="flex items-center justify-center w-14 h-14 bg-blue-600 text-white rounded-full shadow-lg hover:bg-blue-700 transition-all hover:scale-110"
          title="Call us"
        >
          <Phone className="w-6 h-6" />
        </Link>
        <Link
          href="https://wa.me/919427518409"
          target="_blank"
          className="flex items-center justify-center w-14 h-14 bg-green-500 text-white rounded-full shadow-lg hover:bg-green-600 transition-all hover:scale-110"
          title="WhatsApp"
        >
          <MessageCircle className="w-6 h-6" />
        </Link>
      </div>

      {/* Navigation */}
      <nav className="sticky top-0 z-40 bg-white shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Waves className="w-8 h-8 text-blue-600" />
            <h1 className="text-2xl font-bold text-gray-900">Prabhat Marketing</h1>
          </div>
          <div className="hidden md:flex gap-8">
            <button onClick={() => scrollToSection('about')} className="text-gray-700 hover:text-blue-600 transition">About</button>
            <button onClick={() => scrollToSection('products')} className="text-gray-700 hover:text-blue-600 transition">Products</button>
            <button onClick={() => scrollToSection('brands')} className="text-gray-700 hover:text-blue-600 transition">Brands</button>
            <button onClick={() => scrollToSection('visiting-card')} className="text-gray-700 hover:text-blue-600 transition">Card</button>
            <button onClick={() => scrollToSection('contact')} className="text-gray-700 hover:text-blue-600 transition">Contact</button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center bg-gradient-to-r from-blue-50 to-cyan-50 overflow-hidden">
        {/* Animated water wave background */}
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" viewBox="0 0 1200 600" preserveAspectRatio="none">
            <defs>
              <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#0EA5E9" />
                <stop offset="100%" stopColor="#06B6D4" />
              </linearGradient>
            </defs>
            <path
              d="M0,300 Q300,250 600,300 T1200,300 L1200,600 L0,600 Z"
              fill="url(#gradient)"
              className="animate-pulse"
            />
          </svg>
        </div>

        <div className="relative z-10 text-center max-w-2xl mx-auto px-4">
          <div className="flex justify-center gap-3 mb-6">
            <Pipe className="w-12 h-12 text-blue-600" />
            <Droplet className="w-12 h-12 text-cyan-600" />
            <Waves className="w-12 h-12 text-blue-600" />
          </div>
          <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-4">Prabhat Marketing</h2>
          <p className="text-xl md:text-2xl text-gray-700 mb-2">Complete Solution for Sanitaryware, Pipes & Bathroom Fittings</p>
          <p className="text-lg text-gray-600 mb-8">Quality Products | Trusted Service | Local Expertise</p>
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white">
              Explore Products
            </Button>
            <Link href="tel:+919427518409">
              <Button size="lg" variant="outline" className="border-blue-600 text-blue-600 hover:bg-blue-50">
                <Phone className="w-5 h-5 mr-2" />
                Call Now
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 md:py-24 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-gray-900 mb-8 text-center">About Us</h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="flex justify-center">
              <div className="w-64 h-64 rounded-full bg-gradient-to-br from-blue-100 to-cyan-100 flex items-center justify-center">
                <Waves className="w-32 h-32 text-blue-600 opacity-50" />
              </div>
            </div>
            <div>
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                Prabhat Marketing is a trusted supplier of high-quality sanitaryware, pipes, fittings, tiles, and water solutions in Palanpur. We provide durable and modern solutions for homes and businesses.
              </p>
              <div className="grid grid-cols-3 gap-4">
                <Card className="p-4 text-center border-blue-200">
                  <Pipe className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                  <p className="font-semibold text-gray-900">Pipes</p>
                </Card>
                <Card className="p-4 text-center border-cyan-200">
                  <Droplet className="w-8 h-8 text-cyan-600 mx-auto mb-2" />
                  <p className="font-semibold text-gray-900">Fittings</p>
                </Card>
                <Card className="p-4 text-center border-blue-200">
                  <Waves className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                  <p className="font-semibold text-gray-900">Tanks</p>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Categories */}
      <section id="products" className="py-16 md:py-24 px-4 bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">Our Products</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: 'Sanitaryware', desc: 'Toilets, Wash Basins, Urinals' },
              { title: 'Pipes & Fittings', desc: 'PVC, Metal, and Flexible Pipes' },
              { title: 'Water Tanks', desc: 'Various Capacity Tanks' },
              { title: 'Tiles & Decor', desc: 'Bathroom Tiles & Accessories' },
              { title: 'Chemicals', desc: 'Plumbing & Cleaning Materials' },
              { title: 'Accessories', desc: 'Taps, Showers, and Hardware' },
            ].map((product, i) => (
              <Card
                key={i}
                className="p-6 border border-blue-100 hover:shadow-lg hover:scale-105 transition-all duration-300 cursor-pointer bg-gradient-to-br from-blue-50 to-cyan-50"
              >
                <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mb-4">
                  {i === 0 && <Droplet className="w-6 h-6 text-white" />}
                  {i === 1 && <Pipe className="w-6 h-6 text-white" />}
                  {i === 2 && <Waves className="w-6 h-6 text-white" />}
                  {i === 3 && <Droplet className="w-6 h-6 text-white" />}
                  {i === 4 && <Pipe className="w-6 h-6 text-white" />}
                  {i === 5 && <Waves className="w-6 h-6 text-white" />}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{product.title}</h3>
                <p className="text-gray-600">{product.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Brands */}
      <section id="brands" className="py-16 md:py-24 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-gray-900 mb-4 text-center">Authorized Dealer</h2>
          <p className="text-center text-gray-600 mb-12 text-lg">Trusted Supplier of Premium Brands</p>
          <div className="grid md:grid-cols-5 gap-6">
            {['Astral', 'Supreme', 'Sintex', 'Kajaria', 'Ashirvad'].map((brand, i) => (
              <Card
                key={i}
                className="p-6 border border-gray-200 flex items-center justify-center min-h-[120px] hover:shadow-md transition-all hover:border-blue-400"
              >
                <div className="text-center">
                  <div className="text-sm font-semibold text-blue-600 mb-2">✓ Authorized</div>
                  <p className="font-bold text-gray-900 text-lg">{brand}</p>
                </div>
              </Card>
            ))}
          </div>
          <div className="mt-12 p-6 bg-blue-50 rounded-lg text-center border border-blue-200">
            <p className="text-xl font-semibold text-gray-900">🏆 Trusted Supplier | Quality Assured</p>
          </div>
        </div>
      </section>

      {/* Founders Section */}
      <section className="py-16 md:py-24 px-4 bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">Meet Our Team</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              { name: 'Lijeshbhai Patel', phone: '94275 18409' },
              { name: 'Prakash Patel', phone: '94261 06661' },
            ].map((founder, i) => (
              <Card key={i} className="p-8 border border-blue-100 bg-gradient-to-br from-blue-50 to-cyan-50 hover:shadow-lg transition-all">
                <div className="flex items-start gap-6">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-400 to-cyan-400 flex items-center justify-center text-white text-2xl font-bold">
                    {founder.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">{founder.name}</h3>
                    <a
                      href={`tel:+91${founder.phone.replace(/\s/g, '')}`}
                      className="text-blue-600 hover:text-blue-800 font-semibold flex items-center gap-2"
                    >
                      <Phone className="w-4 h-4" />
                      {founder.phone}
                    </a>
                    <p className="text-gray-600 mt-3 text-sm">Serving customers with trust and quality</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Visiting Card Section */}
      <section id="visiting-card" className="py-16 md:py-24 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-gray-900 mb-4 text-center">Our Visiting Card</h2>
          <p className="text-center text-gray-600 mb-12 text-lg">Premium Quality Sanitaryware & Plumbing Solutions</p>
          
          <div className="flex justify-center">
            <Card className="border-2 border-gray-300 overflow-hidden shadow-2xl hover:shadow-3xl transition-all hover:scale-105 duration-300 max-w-lg">
              <div className="relative w-full aspect-video">
                <Image
                  src="/visiting-card.jpg"
                  alt="Prabhat Marketing Visiting Card"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              <div className="p-6 bg-gray-50 text-center">
                <p className="text-sm text-gray-600">Professional Visiting Card</p>
                <p className="font-semibold text-gray-900 mt-2">Prabhat Marketing</p>
              </div>
            </Card>
          </div>

          <div className="mt-12 grid md:grid-cols-2 gap-8">
            <Card className="p-6 border border-blue-100 bg-blue-50">
              <p className="font-semibold text-gray-900 mb-4">📍 Address</p>
              <p className="text-gray-700">B/h Cozy Tower, Dhundhiyawadi Road, Palanpur (B.K.) 325001</p>
            </Card>
            <Card className="p-6 border border-green-100 bg-green-50">
              <p className="font-semibold text-gray-900 mb-4">🏪 Business</p>
              <p className="text-gray-700">All Type of Sanitaryware, Pipes, Fittings, Water Tanks, Tiles & Chemicals</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 md:py-24 px-4 bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">Customer Testimonials</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              'Best quality pipes and fittings in Palanpur!',
              'Excellent service and professional team. Highly recommended!',
              'Great products at competitive prices. Always available to help.',
            ].map((testimonial, i) => (
              <Card key={i} className="p-6 border border-blue-100 bg-blue-50 hover:shadow-lg transition-all">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, j) => (
                    <span key={j} className="text-yellow-400">★</span>
                  ))}
                </div>
                <p className="text-gray-700 font-medium mb-4">{testimonial}</p>
                <div className="w-10 h-10 rounded-full bg-blue-400 flex items-center justify-center text-white font-bold">
                  {testimonial.charAt(0).toUpperCase()}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 md:py-24 px-4 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-8">Get In Touch</h2>
          
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <Card className="p-6 border border-blue-200 bg-blue-50">
              <Phone className="w-8 h-8 text-blue-600 mx-auto mb-4" />
              <p className="font-semibold text-gray-900 mb-2">Call Us</p>
              <a href="tel:+919427518409" className="text-blue-600 hover:text-blue-800">94275 18409</a>
              <a href="tel:+919426106661" className="block text-blue-600 hover:text-blue-800">94261 06661</a>
            </Card>
            
            <Card className="p-6 border border-green-200 bg-green-50">
              <MessageCircle className="w-8 h-8 text-green-600 mx-auto mb-4" />
              <p className="font-semibold text-gray-900 mb-2">WhatsApp</p>
              <a href="https://wa.me/919427518409" target="_blank" rel="noopener noreferrer" className="text-green-600 hover:text-green-800">
                Message us
              </a>
            </Card>

            <Card className="p-6 border border-gray-200 bg-gray-50">
              <MapPin className="w-8 h-8 text-gray-600 mx-auto mb-4" />
              <p className="font-semibold text-gray-900 mb-2">Address</p>
              <p className="text-gray-700 text-sm">Palanpur, B.K. 325001</p>
            </Card>
          </div>

          <Link href="https://wa.me/919427518409" target="_blank">
            <Button size="lg" className="bg-green-500 hover:bg-green-600 text-white">
              <MessageCircle className="w-5 h-5 mr-2" />
              WhatsApp Now
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                <Waves className="w-6 h-6" />
                Prabhat Marketing
              </h3>
              <p className="text-gray-400">Complete solutions for sanitaryware and plumbing needs.</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#about" className="hover:text-white transition">About</a></li>
                <li><a href="#products" className="hover:text-white transition">Products</a></li>
                <li><a href="#contact" className="hover:text-white transition">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <p className="text-gray-400 text-sm">Palanpur, Gujarat 325001</p>
              <p className="text-gray-400 text-sm">📞 94275 18409</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Hours</h4>
              <p className="text-gray-400 text-sm">Mon - Sat: 10 AM - 7 PM</p>
              <p className="text-gray-400 text-sm">Sunday: Closed</p>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Prabhat Marketing. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
