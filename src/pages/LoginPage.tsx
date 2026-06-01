import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Mail, Lock, Loader2, Candy } from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import toast from 'react-hot-toast';

export default function LoginPage() {
  const navigate = useNavigate();
  const { signIn, loading } = useAuthStore();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      toast.error('Preencha todos os campos.');
      return;
    }
    const { error } = await signIn(email, password);
    if (error) {
      toast.error('E-mail ou senha inválidos.');
    } else {
      toast.success('Bem-vinda de volta! 🍬');
      navigate('/loja');
    }
  };

  // Demo login for preview
  const handleDemoLogin = async () => {
    setEmail('demo@dulcita.com.br');
    setPassword('demo123456');
    toast('Modo demonstração ativo 🍭', { icon: '🍬' });
    navigate('/loja');
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Panel - Decorative */}
      <div
        className="hidden lg:flex lg:w-1/2 relative overflow-hidden flex-col items-center justify-center"
        style={{
          background: 'linear-gradient(135deg, #f9a8d4 0%, #f472b6 30%, #ec4899 60%, #db2777 100%)',
        }}
      >
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(12)].map((_, i) => (
            <div
              key={i}
              className="absolute rounded-full opacity-20"
              style={{
                width: `${40 + (i * 23) % 80}px`,
                height: `${40 + (i * 23) % 80}px`,
                background: 'white',
                top: `${(i * 173) % 90}%`,
                left: `${(i * 137) % 90}%`,
                animation: `float ${3 + (i % 3)}s ease-in-out infinite alternate`,
                animationDelay: `${i * 0.3}s`,
              }}
            />
          ))}
        </div>
        <div className="relative z-10 text-center text-white px-8">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
              <Candy className="w-8 h-8 text-white" />
            </div>
          </div>
          <h1 className="text-5xl font-bold mb-3 tracking-tight">Dulcita</h1>
          <p className="text-xl text-pink-100 mb-8">Doces que encantam ✨</p>
          <div className="space-y-3 text-pink-100">
            <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-xl px-5 py-3">
              <span className="text-2xl">🍫</span>
              <span>Brigadeiros gourmet artesanais</span>
            </div>
            <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-xl px-5 py-3">
              <span className="text-2xl">🍬</span>
              <span>Docinhos com sabores exclusivos</span>
            </div>
            <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-xl px-5 py-3">
              <span className="text-2xl">🎁</span>
              <span>Caixas especiais para presentes</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right Panel - Form */}
      <div className="flex-1 flex items-center justify-center p-8 bg-rose-50">
        <div className="w-full max-w-md">
          {/* Mobile Logo */}
          <div className="lg:hidden flex items-center justify-center gap-2 mb-8">
            <div className="w-10 h-10 bg-pink-500 rounded-xl flex items-center justify-center">
              <Candy className="w-5 h-5 text-white" />
            </div>
            <span className="text-2xl font-bold text-pink-600">Dulcita</span>
          </div>

          <div className="bg-white rounded-3xl shadow-xl shadow-pink-100 p-8">
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-gray-800">Bem-vinda! 👋</h2>
              <p className="text-gray-500 mt-1">Entre na sua conta para continuar</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Email */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">E-mail</label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-gray-400 pointer-events-none" size={18} />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="seu@email.com.br"
                    className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-pink-400 focus:border-transparent transition-all"
                    required
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Senha</label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-gray-400 pointer-events-none" size={18} />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Sua senha"
                    className="w-full pl-11 pr-11 py-3 border border-gray-200 rounded-xl text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-pink-400 focus:border-transparent transition-all"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              {/* Forgot Password */}
              <div className="flex justify-end">
                <Link
                  to="/esqueceu-senha"
                  className="text-sm text-pink-500 hover:text-pink-700 font-medium transition-colors"
                >
                  Esqueceu a senha?
                </Link>
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 bg-gradient-to-r from-pink-500 to-rose-500 text-white font-semibold rounded-xl hover:from-pink-600 hover:to-rose-600 transition-all shadow-lg shadow-pink-200 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : null}
                {loading ? 'Entrando...' : 'Entrar'}
              </button>

              {/* Demo */}
              <button
                type="button"
                onClick={handleDemoLogin}
                className="w-full py-3 border-2 border-pink-200 text-pink-600 font-semibold rounded-xl hover:bg-pink-50 transition-all text-sm"
              >
                🍬 Acessar como visitante (demo)
              </button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-gray-500 text-sm">
                Não tem uma conta?{' '}
                <Link to="/cadastro" className="text-pink-500 hover:text-pink-700 font-semibold transition-colors">
                  Cadastre-se
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
