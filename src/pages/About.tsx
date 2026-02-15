import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Leaf, PenTool, Globe } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="pt-20 bg-white text-black">
      {/* --- Section 1: Hero Narrative --- */}
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden bg-black">
        <motion.img 
          initial={{ scale: 1.2, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.6 }}
          transition={{ duration: 1.5 }}
          src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&q=80&w=2070" 
          className="absolute inset-0 w-full h-full object-cover grayscale"
          alt="Studio"
        />
        <div className="relative z-10 text-center text-white px-6">
          <motion.span 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-xs uppercase tracking-[0.5em] mb-4 block"
          >
            Since 2026
          </motion.span>
          <motion.h1 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="font-serif text-5xl md:text-8xl tracking-tighter"
          >
            The Soul of Fondersee.
          </motion.h1>
        </div>
      </section>

      {/* --- Section 2: Manifest --- */}
      <section className="py-32 px-6 max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-xs uppercase tracking-[0.3em] text-gray-400 mb-8 font-bold">Our Philosophy</h2>
          <p className="font-serif text-2xl md:text-4xl leading-relaxed italic text-gray-800">
            "Kami percaya bahwa pakaian bukan sekadar penutup tubuh, melainkan arsitektur yang Anda bawa ke mana saja. Fondersee lahir dari keinginan untuk menghentikan siklus 'fast-fashion' dan kembali ke esensi kualitas yang abadi."
          </p>
        </motion.div>
      </section>

      {/* --- Section 3: The Pillars (Grid) --- */}
      <section className="py-24 bg-gray-50 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {[
            { icon: <PenTool size={32} />, title: "Precision Design", desc: "Setiap jahitan dihitung secara matematis untuk kenyamanan maksimal." },
            { icon: <Leaf size={32} />, title: "Sustainably Sourced", desc: "Menggunakan material organik dan ramah lingkungan dari supplier terpilih." },
            { icon: <ShieldCheck size={32} />, title: "Lifetime Quality", desc: "Produk kami dirancang untuk bertahan melewati dekade, bukan sekadar musim." },
            { icon: <Globe size={32} />, title: "Ethical Labor", desc: "Kami memastikan setiap pengrajin kami bekerja dalam kondisi yang adil dan layak." }
          ].map((pillar, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="space-y-4"
            >
              <div className="text-black">{pillar.icon}</div>
              <h3 className="font-serif text-xl">{pillar.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{pillar.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* --- Section 4: Story & Image --- */}
      <section className="py-32 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
          <div className="relative h-[600px] overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&q=80&w=800" 
              className="w-full h-full object-cover"
              alt="The Atelier"
            />
          </div>
          <div className="space-y-8">
            <h2 className="font-serif text-4xl md:text-5xl">Crafted in Bandung, Designed for the World.</h2>
            <div className="space-y-6 text-gray-600 leading-relaxed text-lg font-light">
              <p>
                Berbasis di pusat kreatif Bandung, Fondersee dimulai sebagai studio kecil yang bereksperimen dengan struktur kain Italia dan siluet minimalis Jepang.
              </p>
              <p>
                Kami tidak mengikuti kalender fashion tradisional. Kami merilis koleksi saat desain tersebut sudah sempurna. Bagi kami, kemewahan sejati adalah waktu—waktu untuk mendesain, waktu untuk membuat, dan waktu untuk Anda memakainya.
              </p>
              <p className="font-serif italic text-black font-medium">
                "Welcome to the movement of intentional living."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* --- Section 5: Call to Action --- */}
      <section className="py-32 bg-black text-white text-center px-6">
        <h2 className="font-serif text-4xl mb-8">Ready to start your journey?</h2>
        <a 
          href="/search" 
          className="inline-block border border-white px-12 py-4 uppercase tracking-[0.3em] text-xs hover:bg-white hover:text-black transition-all duration-500"
        >
          Explore Collection
        </a>
      </section>
    </div>
  );
};

export default About;