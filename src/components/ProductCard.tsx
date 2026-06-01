import { useState } from 'react';
import { ShoppingCart, ChevronDown } from 'lucide-react';
import type { Product } from '../data/products';
import { useCartStore } from '../store/cartStore';
import toast from 'react-hot-toast';

interface ProductCardProps {
  product: Product;
}

const badgeColors: Record<string, string> = {
  'Mais Vendido': 'bg-amber-400 text-amber-900',
  'Novidade': 'bg-purple-400 text-white',
  'Exclusivo': 'bg-rose-500 text-white',
  'Presente': 'bg-teal-400 text-white',
};

export default function ProductCard({ product }: ProductCardProps) {
  const [selectedFlavor, setSelectedFlavor] = useState(product.flavors[0]);
  const [isFlavorOpen, setIsFlavorOpen] = useState(false);
  const [imgError, setImgError] = useState(false);
  const { addItem, setCartOpen } = useCartStore();

  const formatPrice = (value: number) =>
    value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

  const handleAddToCart = () => {
    addItem({
      productId: product.id,
      name: product.name,
      price: product.price,
      quantity: 1,
      flavor: selectedFlavor,
      image: product.image,
    });
    toast.custom((t) => (
      <div className={`${t.visible ? 'animate-enter' : 'animate-leave'} flex items-center gap-3 bg-white shadow-xl rounded-2xl px-4 py-3 border border-pink-100`}>
        <span className="text-2xl">🍬</span>
        <div>
          <p className="text-sm font-semibold text-gray-800">{product.name} adicionado!</p>
          <p className="text-xs text-pink-500">Sabor: {selectedFlavor}</p>
        </div>
        <button
          onClick={() => { setCartOpen(true); }}
          className="ml-2 text-xs bg-pink-500 text-white px-3 py-1.5 rounded-lg font-medium hover:bg-pink-600"
        >
          Ver carrinho
        </button>
      </div>
    ), { duration: 3000 });
  };

  return (
    <div className="bg-white rounded-3xl shadow-md shadow-pink-50 hover:shadow-lg hover:shadow-pink-100 transition-all duration-300 overflow-hidden group flex flex-col">
      {/* Image */}
      <div className="relative overflow-hidden bg-rose-50 h-52">
        {!imgError ? (
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <span className="text-6xl">🍬</span>
          </div>
        )}

        {/* Badge */}
        {product.badge && (
          <div className={`absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-bold ${badgeColors[product.badge] || 'bg-gray-200 text-gray-700'}`}>
            {product.badge}
          </div>
        )}

        {/* Category */}
        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded-full text-xs font-semibold text-gray-600">
          {product.category}
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        <h3 className="text-lg font-bold text-gray-800 mb-1">{product.name}</h3>
        <p className="text-gray-500 text-sm mb-4 flex-1 leading-relaxed">{product.description}</p>

        {/* Price */}
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-xs text-gray-400 uppercase font-semibold tracking-wide">Preço (unid.)</p>
            <p className="text-2xl font-bold text-pink-600">{formatPrice(product.price)}</p>
          </div>
        </div>

        {/* Flavor Selector */}
        <div className="mb-4">
          <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">
            Escolher sabor
          </label>
          <div className="relative">
            <button
              type="button"
              onClick={() => setIsFlavorOpen(!isFlavorOpen)}
              className="w-full flex items-center justify-between px-4 py-2.5 border-2 border-pink-100 rounded-xl text-sm font-medium text-gray-700 bg-rose-50 hover:border-pink-300 hover:bg-rose-100 transition-all focus:outline-none focus:ring-2 focus:ring-pink-300"
            >
              <span>{selectedFlavor}</span>
              <ChevronDown size={16} className={`text-pink-400 transition-transform ${isFlavorOpen ? 'rotate-180' : ''}`} />
            </button>

            {isFlavorOpen && (
              <div className="absolute z-20 top-full left-0 right-0 mt-1 bg-white border border-pink-100 rounded-2xl shadow-xl overflow-hidden">
                <div className="max-h-40 overflow-y-auto">
                  {product.flavors.map((flavor) => (
                    <button
                      key={flavor}
                      type="button"
                      onClick={() => { setSelectedFlavor(flavor); setIsFlavorOpen(false); }}
                      className={`w-full text-left px-4 py-2.5 text-sm hover:bg-rose-50 transition-colors ${
                        selectedFlavor === flavor ? 'bg-pink-50 text-pink-600 font-semibold' : 'text-gray-700'
                      }`}
                    >
                      {selectedFlavor === flavor && <span className="mr-2">✓</span>}
                      {flavor}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Add to Cart */}
        <button
          onClick={handleAddToCart}
          className="w-full flex items-center justify-center gap-2 py-3 bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white font-semibold rounded-2xl transition-all shadow-md shadow-pink-200 active:scale-95"
        >
          <ShoppingCart size={18} />
          Adicionar ao carrinho
        </button>
      </div>
    </div>
  );
}
