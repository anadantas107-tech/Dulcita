import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Mail, Lock, User, Loader2, Candy, CheckCircle2 } from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import toast from 'react-hot-toast';

export default function RegisterPage() {
  const navigate = useNavigate();
  const { signUp, loading } = useAuthStore();
  const [form, setForm] = useState({ email: '', name: '', password: '', confirmPassword: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const passwordMatch = form.password && form.confirmPassword && form.password === form.confirmPassword;
  const passwordStrong = form.password.length >= 8;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.email || !form.name || !form.password || !form.confirmPassword) {
      toast.error('Preencha todos os campos.');
      return;
    }
    if (form.password !== form.confirmPassword) {
      toast.error('As senhas não coincidem.');
      return;
    }
    if (form.password.length < 8) {
      toast.error('A senha deve ter pelo menos 8 caracteres.');
      return;
    }
    const { error } = await signUp(form.email, form.name, form.password);
    if (error) {
      toast.error('Erro ao criar conta. Tente novamente.');
    } else {
      toast.success('Conta criada com sucesso! Bem-vinda à Dulcita 🍬');
      navigate('/loja');
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Panel */}
      <div
        className="hidden lg:flex lg:w-1/2 relative overflow-hidden flex-col items-center justify-center"
        style={{
          background: 'linear-gradient(135deg, #fda4af 0%, #fb7185 30%, #f43f5e 60%, #e11d48 100%)',
        }}
      >
        <div className="absolute inset-0 overflow-hidden">
          {['🍬', '🍫', '🎂', '🧁', '🍩', '🍭', '❤️', '✨', '🌸', '🎀'].map((emoji, i) => (
            <div
              key={i}
              className="absolute text-2xl select-none"
              style={{
                top: `${(i * 173) % 85}%`,
                left: `${(i * 137) % 85}%`,
                opacity: 0.3,
                fontSize: `${1.5 + (i % 3) * 0.5}rem`,
              }}
            >
              {emoji}
            </div>
          ))}
        </div>
        <div className="relative z-10 text-center text-white px-8">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
              <Candy className="w-8 h-8 text-white" />
            </div>
          </div>
          <h1 className="text-5xl font-bold mb-3 tracking-tight">Dulcita</h1>
          <p className="text-xl text-rose-100 mb-8">Crie sua conta e comece a pedir! 🎉</p>
          <div className="space-y-4 text-left">
            {[
              { icon: '✅', text: 'Acompanhe seus pedidos em tempo real' },
              { icon: '💌', text: 'Receba promoções exclusivas' },
              { icon: '⭐', text: 'Programa de fidelidade com pontos' },
              { icon: '🎁', text: 'Presente de boas-vindas especial' },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-xl px-5 py-3">
                <span className="text-xl">{item.icon}</span>
                <span className="text-rose-50">{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Panel */}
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
              <h2 className="text-3xl font-bold text-gray-800">Criar conta 🎉</h2>
              <p className="text-gray-500 mt-1">Junte-se à família Dulcita</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Name */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Nome completo</label>
                <div className="relative">
                  <User size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Seu nome completo"
                    className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-pink-400 focus:border-transparent transition-all"
                    required
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">E-mail</label>
                <div className="relative">
                  <Mail size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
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
                  <Lock size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    value={form.password}
                    onChange={handleChange}
                    placeholder="Mínimo 8 caracteres"
                    className="w-full pl-11 pr-11 py-3 border border-gray-200 rounded-xl text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-pink-400 focus:border-transparent transition-all"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
                {form.password && (
                  <div className={`flex items-center gap-1.5 mt-1.5 text-xs font-medium ${passwordStrong ? 'text-green-600' : 'text-amber-500'}`}>
                    <CheckCircle2 size={13} />
                    {passwordStrong ? 'Senha segura ✓' : 'Use pelo menos 8 caracteres'}
                  </div>
                )}
              </div>

              {/* Confirm Password */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Confirmar senha</label>
                <div className="relative">
                  <Lock size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                  <input
                    type={showConfirm ? 'text' : 'password'}
                    name="confirmPassword"
                    value={form.confirmPassword}
                    onChange={handleChange}
                    placeholder="Repita a senha"
                    className={`w-full pl-11 pr-11 py-3 border rounded-xl text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:border-transparent transition-all ${
                      form.confirmPassword && !passwordMatch
                        ? 'border-red-300 focus:ring-red-400'
                        : form.confirmPassword && passwordMatch
                        ? 'border-green-300 focus:ring-green-400'
                        : 'border-gray-200 focus:ring-pink-400'
                    }`}
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirm(!showConfirm)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
                {form.confirmPassword && (
                  <p className={`text-xs font-medium mt-1.5 ${passwordMatch ? 'text-green-600' : 'text-red-500'}`}>
                    {passwordMatch ? '✓ Senhas coincidem' : '✗ Senhas não coincidem'}
                  </p>
                )}
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 bg-gradient-to-r from-pink-500 to-rose-500 text-white font-semibold rounded-xl hover:from-pink-600 hover:to-rose-600 transition-all shadow-lg shadow-pink-200 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2 mt-2"
              >
                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : null}
                {loading ? 'Criando conta...' : 'Criar minha conta'}
              </button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-gray-500 text-sm">
                Já tem uma conta?{' '}
                <Link to="/login" className="text-pink-500 hover:text-pink-700 font-semibold transition-colors">
                  Entrar
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
