import { ShoppingBag, LogOut, User, Candy, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { useCartStore } from '../store/cartStore';
import toast from 'react-hot-toast';

export default function Navbar() {
  const { user, signOut } = useAuthStore();
  const { getTotalItems, toggleCart } = useCartStore();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const totalItems = getTotalItems();

  const handleSignOut = async () => {
    await signOut();
    toast.success('Até logo! 👋');
    navigate('/login');
  };

  const userName = user?.user_metadata?.full_name || user?.email?.split('@')[0] || 'Visitante';

  return (
    <nav className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-pink-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/loja" className="flex items-center gap-2 group">
            <div className="w-9 h-9 bg-gradient-to-br from-pink-500 to-rose-500 rounded-xl flex items-center justify-center shadow-md shadow-pink-200 group-hover:shadow-pink-300 transition-all">
              <Candy className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="text-xl font-extrabold text-pink-600 tracking-tight">Dulcita</span>
              <span className="text-xs text-gray-400 block leading-none -mt-0.5">Loja de Doces</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-6">
            <Link to="/loja" className="text-gray-600 hover:text-pink-600 font-medium text-sm transition-colors">
              Vitrine
            </Link>
            <a href="#categorias" className="text-gray-600 hover:text-pink-600 font-medium text-sm transition-colors">
              Categorias
            </a>
            <a href="#sobre" className="text-gray-600 hover:text-pink-600 font-medium text-sm transition-colors">
              Sobre nós
            </a>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3">
            {/* User Info - Desktop */}
            {user && (
              <div className="hidden md:flex items-center gap-2 bg-pink-50 rounded-xl px-3 py-1.5">
                <div className="w-7 h-7 bg-pink-200 rounded-full flex items-center justify-center">
                  <User size={14} className="text-pink-600" />
                </div>
                <span className="text-sm font-medium text-pink-700 max-w-24 truncate">{userName}</span>
              </div>
            )}

            {/* Cart */}
            <button
              onClick={toggleCart}
              className="relative p-2.5 bg-pink-50 hover:bg-pink-100 rounded-xl transition-colors group"
            >
              <ShoppingBag size={20} className="text-pink-600 group-hover:text-pink-700" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-pink-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
                  {totalItems > 9 ? '9+' : totalItems}
                </span>
              )}
            </button>

            {/* Sign Out - Desktop */}
            {user ? (
              <button
                onClick={handleSignOut}
                className="hidden md:flex items-center gap-1.5 px-3 py-2 text-gray-500 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all text-sm font-medium"
              >
                <LogOut size={16} />
                Sair
              </button>
            ) : (
              <Link
                to="/login"
                className="hidden md:flex items-center gap-1.5 px-4 py-2 bg-pink-500 hover:bg-pink-600 text-white rounded-xl transition-all text-sm font-semibold"
              >
                Entrar
              </Link>
            )}

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden p-2 hover:bg-gray-100 rounded-xl transition-colors"
            >
              {menuOpen ? <X size={20} className="text-gray-600" /> : <Menu size={20} className="text-gray-600" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden border-t border-pink-100 py-4 space-y-3">
            {user && (
              <div className="flex items-center gap-2 px-2 pb-3 border-b border-pink-100">
                <div className="w-8 h-8 bg-pink-200 rounded-full flex items-center justify-center">
                  <User size={16} className="text-pink-600" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-700">{userName}</p>
                  <p className="text-xs text-gray-400">{user.email}</p>
                </div>
              </div>
            )}
            <Link to="/loja" className="block px-2 py-1.5 text-gray-700 font-medium text-sm" onClick={() => setMenuOpen(false)}>Vitrine</Link>
            <a href="#categorias" className="block px-2 py-1.5 text-gray-700 font-medium text-sm" onClick={() => setMenuOpen(false)}>Categorias</a>
            <a href="#sobre" className="block px-2 py-1.5 text-gray-700 font-medium text-sm" onClick={() => setMenuOpen(false)}>Sobre nós</a>
            {user ? (
              <button onClick={handleSignOut} className="flex items-center gap-2 px-2 py-1.5 text-red-500 font-medium text-sm">
                <LogOut size={16} /> Sair
              </button>
            ) : (
              <Link to="/login" className="block px-4 py-2 bg-pink-500 text-white rounded-xl text-sm font-semibold text-center" onClick={() => setMenuOpen(false)}>
                Entrar
              </Link>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
