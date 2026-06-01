import { X, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { useCartStore } from '../store/cartStore';
import toast from 'react-hot-toast';

export default function CartDrawer() {
  const { items, isOpen, setCartOpen, removeItem, updateQuantity, clearCart, getTotalPrice } = useCartStore();

  const handleCheckout = () => {
    if (items.length === 0) return;
    toast.success('Pedido realizado com sucesso! 🎉\nEntraremos em contato em breve.', { duration: 4000 });
    clearCart();
    setCartOpen(false);
  };

  const formatPrice = (value: number) =>
    value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 transition-opacity"
          onClick={() => setCartOpen(false)}
        />
      )}

      {/* Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-full max-w-sm bg-white z-50 shadow-2xl flex flex-col transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-pink-500" />
            <h2 className="text-lg font-bold text-gray-800">Meu Carrinho</h2>
            {items.length > 0 && (
              <span className="bg-pink-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                {items.length}
              </span>
            )}
          </div>
          <button
            onClick={() => setCartOpen(false)}
            className="p-2 hover:bg-gray-100 rounded-xl transition-colors"
          >
            <X size={20} className="text-gray-500" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center gap-4">
              <div className="text-6xl">🛒</div>
              <div>
                <p className="text-gray-700 font-semibold">Seu carrinho está vazio</p>
                <p className="text-gray-400 text-sm mt-1">Adicione deliciosos doces para continuar 🍬</p>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item, index) => (
                <div key={`${item.productId}-${item.flavor}-${index}`} className="flex gap-3 bg-rose-50 rounded-2xl p-3">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 object-cover rounded-xl flex-shrink-0"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = 'https://via.placeholder.com/64x64/fce7f3/be185d?text=🍬';
                    }}
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="font-semibold text-gray-800 text-sm truncate">{item.name}</p>
                        <p className="text-xs text-pink-500 font-medium mt-0.5">Sabor: {item.flavor}</p>
                      </div>
                      <button
                        onClick={() => removeItem(item.productId, item.flavor)}
                        className="text-gray-300 hover:text-red-400 transition-colors flex-shrink-0"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                    <div className="flex items-center justify-between mt-2">
                      <span className="font-bold text-pink-600 text-sm">{formatPrice(item.price * item.quantity)}</span>
                      <div className="flex items-center gap-2 bg-white rounded-xl p-1">
                        <button
                          onClick={() => updateQuantity(item.productId, item.flavor, item.quantity - 1)}
                          className="w-6 h-6 flex items-center justify-center rounded-lg bg-gray-100 hover:bg-pink-100 text-gray-600 hover:text-pink-600 transition-all"
                        >
                          <Minus size={12} />
                        </button>
                        <span className="w-5 text-center text-sm font-bold text-gray-700">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.productId, item.flavor, item.quantity + 1)}
                          className="w-6 h-6 flex items-center justify-center rounded-lg bg-pink-500 hover:bg-pink-600 text-white transition-all"
                        >
                          <Plus size={12} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="px-6 py-5 border-t border-gray-100 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-gray-500 text-sm">Subtotal</span>
              <span className="text-gray-800 font-semibold">{formatPrice(getTotalPrice())}</span>
            </div>
            <div className="flex items-center justify-between pb-3 border-b border-dashed border-gray-200">
              <span className="text-gray-500 text-sm">Entrega</span>
              <span className="text-green-500 font-semibold text-sm">A combinar</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-800 font-bold">Total</span>
              <span className="text-pink-600 font-bold text-lg">{formatPrice(getTotalPrice())}</span>
            </div>

            <button
              onClick={handleCheckout}
              className="w-full py-4 bg-gradient-to-r from-pink-500 to-rose-500 text-white font-bold rounded-2xl hover:from-pink-600 hover:to-rose-600 transition-all shadow-lg shadow-pink-200"
            >
              Finalizar Pedido 🎉
            </button>

            <button
              onClick={clearCart}
              className="w-full py-2 text-gray-400 hover:text-red-400 text-sm font-medium transition-colors"
            >
              Limpar carrinho
            </button>
          </div>
        )}
      </div>
    </>
  );
}
