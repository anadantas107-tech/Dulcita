import { useState } from 'react';
import { Search, Star, Truck, ShieldCheck, RefreshCw } from 'lucide-react';
import Navbar from '../components/Navbar';
import CartDrawer from '../components/CartDrawer';
import ProductCard from '../components/ProductCard';
import { products, categories } from '../data/products';

export default function StorePage() {
  const [activeCategory, setActiveCategory] = useState('Todos');
  const [search, setSearch] = useState('');

  const filtered = products.filter((p) => {
    const matchCat = activeCategory === 'Todos' || p.category === activeCategory;
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.description.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div className="min-h-screen bg-rose-50">
      <Navbar />
      <CartDrawer />

      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-gradient-to-br from-pink-400 via-rose-400 to-pink-600 text-white">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {['🍫', '🍬', '🧁', '🍩', '🎀', '✨', '🌸', '💝'].map((e, i) => (
            <span
              key={i}
              className="absolute select-none opacity-20 animate-bounce"
              style={{
                fontSize: `${1.8 + (i % 3) * 0.8}rem`,
                top: `${(i * 173) % 80}%`,
                left: `${(i * 137) % 90}%`,
                animationDelay: `${i * 0.4}s`,
                animationDuration: `${2 + (i % 3)}s`,
              }}
            >
              {e}
            </span>
          ))}
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-1.5 text-sm font-medium mb-6">
            <Star size={14} className="fill-yellow-300 stroke-yellow-300" />
            <span>Feito com amor e carinho 🍬</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-extrabold mb-4 tracking-tight drop-shadow-md">
            Doces que <span className="text-yellow-200">encantam</span>
          </h1>
          <p className="text-xl text-pink-100 mb-8 max-w-xl mx-auto leading-relaxed">
            Brigadeiros, trufas, beijinhos e muito mais — todos artesanais e feitos com ingredientes selecionados.
          </p>
          <a
            href="#produtos"
            className="inline-flex items-center gap-2 bg-white text-pink-600 font-bold px-8 py-3.5 rounded-2xl hover:bg-pink-50 transition-all shadow-xl shadow-pink-700/20"
          >
            Ver produtos 🛍️
          </a>
        </div>
      </section>

      {/* Benefits Bar */}
      <div className="bg-white border-b border-pink-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { icon: <Truck size={18} className="text-pink-500" />, title: 'Entrega rápida', desc: 'Para toda a região' },
              { icon: <ShieldCheck size={18} className="text-pink-500" />, title: '100% artesanal', desc: 'Feito com amor' },
              { icon: <RefreshCw size={18} className="text-pink-500" />, title: 'Sabores exclusivos', desc: 'Receitas únicas' },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3 justify-center sm:justify-start">
                <div className="w-9 h-9 bg-pink-50 rounded-xl flex items-center justify-center flex-shrink-0">
                  {item.icon}
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-800">{item.title}</p>
                  <p className="text-xs text-gray-500">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Products Section */}
      <section id="produtos" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <div>
            <h2 className="text-3xl font-extrabold text-gray-800">Nossa Vitrine 🍬</h2>
            <p className="text-gray-500 mt-1">Escolha, personalize e peça com facilidade</p>
          </div>

          {/* Search */}
          <div className="relative w-full sm:w-72">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar doces..."
              className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm text-gray-700 bg-white focus:outline-none focus:ring-2 focus:ring-pink-300 focus:border-transparent"
            />
          </div>
        </div>

        {/* Category Filters */}
        <div id="categorias" className="flex gap-2 overflow-x-auto pb-2 mb-8 scrollbar-hide">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`flex-shrink-0 px-5 py-2 rounded-full text-sm font-semibold transition-all ${
                activeCategory === cat
                  ? 'bg-pink-500 text-white shadow-md shadow-pink-200'
                  : 'bg-white text-gray-600 hover:bg-pink-50 hover:text-pink-600 border border-gray-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Results Count */}
        <p className="text-sm text-gray-400 mb-6">
          {filtered.length === 0
            ? 'Nenhum produto encontrado'
            : `${filtered.length} produto${filtered.length !== 1 ? 's' : ''} encontrado${filtered.length !== 1 ? 's' : ''}`}
        </p>

        {/* Product Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="text-5xl mb-4">🔍</div>
            <p className="text-gray-600 font-semibold">Nenhum doce encontrado</p>
            <p className="text-gray-400 text-sm mt-1">Tente outra categoria ou busca</p>
            <button
              onClick={() => { setSearch(''); setActiveCategory('Todos'); }}
              className="mt-4 px-5 py-2.5 bg-pink-500 text-white rounded-xl text-sm font-semibold hover:bg-pink-600 transition-colors"
            >
              Limpar filtros
            </button>
          </div>
        )}
      </section>

      {/* About Section */}
      <section id="sobre" className="bg-white border-t border-pink-100 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="text-5xl mb-4">🍫</div>
          <h2 className="text-3xl font-extrabold text-gray-800 mb-4">Nossa história</h2>
          <p className="text-gray-500 text-lg leading-relaxed mb-8">
            A <strong className="text-pink-600">Dulcita</strong> nasceu do amor por doces artesanais e da vontade de levar
            alegria e sabor para cada pedaço de felicidade servido. Cada receita é preparada com cuidado,
            ingredientes premium e todo o carinho do mundo.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { value: '5+', label: 'Anos de experiência' },
              { value: '50+', label: 'Sabores disponíveis' },
              { value: '2k+', label: 'Clientes felizes' },
              { value: '100%', label: 'Artesanal' },
            ].map((stat, i) => (
              <div key={i} className="bg-rose-50 rounded-2xl p-4">
                <p className="text-3xl font-extrabold text-pink-600 mb-1">{stat.value}</p>
                <p className="text-sm text-gray-500">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center gap-2 mb-3">
            <div className="w-8 h-8 bg-pink-500 rounded-lg flex items-center justify-center">
              <span className="text-base">🍬</span>
            </div>
            <span className="text-xl font-bold text-pink-400">Dulcita</span>
          </div>
          <p className="text-gray-400 text-sm mb-4">Loja online de doces artesanais 🍫</p>
          <div className="flex items-center justify-center gap-6 text-xs text-gray-500">
            <span>© 2025 Dulcita</span>
            <span>·</span>
            <a href="#" className="hover:text-pink-400 transition-colors">Política de Privacidade</a>
            <span>·</span>
            <a href="#" className="hover:text-pink-400 transition-colors">Termos de Uso</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
