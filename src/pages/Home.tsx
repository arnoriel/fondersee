import React, { useState, useEffect } from 'react';
import { useShop, type Product } from '../context/ShopContext';
import ProductModal from '../components/ProductModal';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// --- Data untuk Carousel ---
const HERO_SLIDES = [
  {
    id: 1,
    title: "Elevate Your Presence.",
    subtitle: "Timeless fashion for the modern era. Curated by Fondersee.",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&q=80&w=2070",
    align: "center"
  },
  {
    id: 2,
    title: "The Noir Collection.",
    subtitle: "Discover the beauty of darkness and structured silhouettes.",
    image: "https://www.timeinternational.co.id/wp-content/uploads/COVER-LE-NOIR.jpg",
    align: "left"
  },
  {
    id: 3,
    title: "Ethical Luxury.",
    subtitle: "Crafted with 100% organic materials and fair-trade labor.",
    image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=2070",
    align: "right"
  }
];

const CATEGORIES = [
  { name: 'Outerwear', img: 'https://images.unsplash.com/photo-1544022613-e87ca75a784a?auto=format&fit=crop&q=80&w=800' },
  { name: 'Tops', img: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&q=80&w=800' },
  { name: 'Shoes', img: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&q=80&w=800' },
];

const Home: React.FC = () => {
  const { products } = useShop();
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [currentSlide, setCurrentSlide] = useState(0);

  // Auto-slide logic
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);

  return (
    <div className="pt-20 overflow-x-hidden">
      {/* --- HERO SECTION WITH CAROUSEL --- */}
      <section className="h-[90vh] relative bg-black flex items-center justify-center overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="absolute inset-0"
          >
            <img 
              src={HERO_SLIDES[currentSlide].image} 
              alt="Hero" 
              className="w-full h-full object-cover grayscale opacity-60"
            />
          </motion.div>
        </AnimatePresence>

        {/* Content Overlay */}
        <div className={`relative z-10 w-full max-w-7xl px-8 flex flex-col 
          ${HERO_SLIDES[currentSlide].align === 'left' ? 'items-start text-left' : 
            HERO_SLIDES[currentSlide].align === 'right' ? 'items-end text-right' : 'items-center text-center'}`}>
          <motion.div
            key={`content-${currentSlide}`}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="max-w-3xl text-white space-y-6"
          >
            <h1 className="font-serif text-5xl md:text-8xl leading-none tracking-tighter">
              {HERO_SLIDES[currentSlide].title}
            </h1>
            <p className="text-lg md:text-xl font-light tracking-widest text-gray-300 uppercase">
              {HERO_SLIDES[currentSlide].subtitle}
            </p>
            <div className="pt-4">
              <button className="bg-white text-black px-10 py-4 uppercase tracking-[0.2em] text-xs font-bold hover:bg-black hover:text-white border border-white transition-all duration-300">
                Shop The Collection
              </button>
            </div>
          </motion.div>
        </div>

        {/* Navigation Controls */}
        <div className="absolute bottom-10 right-10 flex gap-4 z-20">
          <button onClick={prevSlide} className="text-white border border-white/30 p-4 hover:bg-white hover:text-black transition-all">
            <ChevronLeft size={20} />
          </button>
          <button onClick={nextSlide} className="text-white border border-white/30 p-4 hover:bg-white hover:text-black transition-all">
            <ChevronRight size={20} />
          </button>
        </div>

        {/* Slide Indicators */}
        <div className="absolute bottom-10 left-10 flex gap-2 z-20">
          {HERO_SLIDES.map((_, idx) => (
            <div 
              key={idx} 
              className={`h-1 transition-all duration-500 ${currentSlide === idx ? 'w-12 bg-white' : 'w-4 bg-white/30'}`} 
            />
          ))}
        </div>
      </section>

      {/* --- BRAND PHILOSOPHY --- */}
      <section className="py-24 px-6 bg-white flex flex-col items-center text-center border-b border-gray-100">
        <span className="text-xs uppercase tracking-[0.4em] text-gray-400 mb-6">Manifesto</span>
        <h2 className="font-serif text-2xl md:text-4xl max-w-3xl leading-snug italic">
          "Architecture you can wear. We believe in simplicity as the ultimate form of sophistication."
        </h2>
      </section>

      {/* --- SHOP BY CATEGORY --- */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CATEGORIES.map((cat, i) => (
            <div key={i} className="group relative h-[500px] overflow-hidden cursor-pointer bg-gray-100">
              <img 
                src={cat.img} 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
                alt={cat.name} 
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
              <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-8">
                <h3 className="font-serif text-3xl mb-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">{cat.name}</h3>
                <div className="h-[1px] w-0 group-hover:w-full bg-white transition-all duration-500 opacity-0 group-hover:opacity-100" />
                <p className="mt-4 text-xs uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">View Products</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* --- LATEST ARRIVALS (Catalog) --- */}
      <section className="py-24 px-6 max-w-7xl mx-auto border-t border-gray-100">
        <div className="flex flex-col md:flex-row justify-between items-baseline mb-16 gap-4">
          <div>
            <h2 className="font-serif text-5xl mb-2">The Essentials</h2>
            <p className="text-gray-500 tracking-wide">Our seasonal staples, refined for everyday life.</p>
          </div>
          <a href="/search" className="flex items-center gap-2 text-sm uppercase tracking-[0.2em] font-bold border-b-2 border-black pb-1 hover:text-gray-500 hover:border-gray-500 transition">
            View All Series <ArrowRight size={16}/>
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-16">
          {products.map((product) => (
            <div key={product.id} className="group cursor-pointer" onClick={() => setSelectedProduct(product)}>
              <div className="relative overflow-hidden h-[550px] mb-6 bg-[#f9f9f9]">
                <img 
                  src={product.images[0]} 
                  alt={product.name} 
                  className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105"
                />
                {/* Overlay with Quick View */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute inset-0 bg-white/20 backdrop-blur-[2px]" />
                  <button className="relative z-10 bg-black text-white px-8 py-3 text-xs uppercase tracking-[0.2em] font-bold">
                    Quick View
                  </button>
                </div>
                {/* Stock Tag */}
                {product.stock < 10 && (
                  <span className="absolute top-4 left-4 bg-white text-black text-[10px] px-2 py-1 uppercase tracking-tighter">
                    Low Stock: {product.stock}
                  </span>
                )}
              </div>
              <div className="space-y-1">
                <p className="text-gray-400 text-[10px] uppercase tracking-widest font-bold">{product.brand}</p>
                <div className="flex justify-between items-start">
                  <h3 className="font-serif text-xl group-hover:underline transition-all">{product.name}</h3>
                  <p className="font-medium text-lg">Rp {product.price.toLocaleString('id-ID')}</p>
                </div>
                <p className="text-gray-400 text-sm italic">{product.category}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* --- FEATURED SECTION (Large Image with Text) --- */}
      <section className="h-[70vh] flex flex-col md:flex-row">
         <div className="w-full md:w-1/2 h-full">
            <img src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=1000" className="w-full h-full object-cover" alt="Featured" />
         </div>
         <div className="w-full md:w-1/2 h-full bg-black text-white p-12 md:p-24 flex flex-col justify-center items-start">
            <span className="text-xs uppercase tracking-[0.4em] text-gray-500 mb-6">Our Craft</span>
            <h2 className="font-serif text-4xl md:text-6xl mb-8 leading-tight">Meticulously Made, Designed for Life.</h2>
            <p className="text-gray-400 mb-10 leading-relaxed text-lg font-light">
              Every Fondersee piece is a result of months of prototyping and material testing. We don't follow trends; we create pieces that last for decades.
            </p>
            <button className="text-white border-b-2 border-white pb-2 hover:text-gray-400 hover:border-gray-400 transition-all uppercase tracking-widest text-sm font-bold">
              Read our story
            </button>
         </div>
      </section>

      <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
    </div>
  );
};

export default Home;
