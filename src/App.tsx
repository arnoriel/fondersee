import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Search from './pages/Search';
import About from './pages/About';
import DetailProduct from './pages/DetailProduct';
import Cart from './pages/Cart';
import CheckoutPage from './pages/CheckoutPage';
import History from './pages/History';
import { ShopProvider } from './context/ShopContext';
import { useEffect } from 'react';

// Scroll to top helper
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

function App() {
  return (
    <ShopProvider>
      <Router>
        <ScrollToTop />
        {/* PERBAIKAN 1: Tambahkan 'flex flex-col' agar layout menjadi vertikal flex */}
        <div className="min-h-screen flex flex-col bg-white text-black font-sans selection:bg-black selection:text-white">
          
          <Navbar />
          
          {/* PERBAIKAN 2: Tambahkan 'flex-grow' (atau flex-1)
              Ini memaksa bagian main untuk mengisi sisa ruang kosong yang ada, 
              mendorong footer ke paling bawah */}
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/search" element={<Search />} />
              <Route path="/about" element={<About />} />
              <Route path="/product/:id" element={<DetailProduct />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/checkout" element={<CheckoutPage />} />
              <Route path="/history" element={<History />} />
            </Routes>
          </main>
          
          {/* Footer Simple */}
          <footer className="bg-black text-white py-12 px-6 mt-20">
             <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center">
                <h2 className="font-serif text-2xl mb-4 md:mb-0">Fondersee.</h2>
                <div className="text-gray-400 text-sm">© 2026 Fondersee Est. All rights reserved.</div>
             </div>
          </footer>
          
        </div>
      </Router>
    </ShopProvider>
  );
}

export default App;