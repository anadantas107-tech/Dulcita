import { Link } from 'react-router-dom';
import { Candy, ShoppingBag, Star, ArrowRight, Lock, User, Store } from 'lucide-react';

const screens = [
  {
    id: 1,
    icon: '🔑',
    title: 'Login',
    description:
      'Acesse sua conta com e-mail e senha. Recupere o acesso caso tenha esquecido sua senha ou crie uma nova conta.',
    features: ['Campo de e-mail', 'Campo de senha', 'Link: Esqueceu a senha?', 'Link: Cadastre-se'],
    color: 'from-pink-400 to-rose-500',
    lightColor: 'bg-pink-50',
    borderColor: 'border-pink-200',
    textColor: 'text-pink-600',
    route: '/login',
    label: 'Ir para Login',
    IconComponent: Lock,
  },
  {
    id: 2,
    icon: '📝',
    title: 'Cadastro',
    description:
      'Crie sua conta na Dulcita preenchendo seus dados pessoais. É rápido, gratuito e você ganha acesso completo à loja.',
    features: ['Nome completo', 'E-mail', 'Senha', 'Confirmação de senha'],
    color: 'from-rose-400 to-pink-500',
    lightColor: 'bg-rose-50',
    borderColor: 'border-rose-200',
    textColor: 'text-rose-600',
    route: '/cadastro',
    label: 'Ir para Cadastro',
    IconComponent: User,
  },
  {
    id: 3,
    icon: '🛍️',
    title: 'Vitrine de Produtos',
    description:
      'Explore nossa seleção de doces artesanais. Filtre por categoria, escolha seu sabor favorito e adicione ao carrinho com um clique.',
    features: ['Nome e preço do produto', 'Seleção de sabor', 'Botão "Adicionar ao carrinho"', 'Filtro por categoria'],
    color: 'from-fuchsia-400 to-pink-500',
    lightColor: 'bg-fuchsia-50',
    borderColor: 'border-fuchsia-200',
    textColor: 'text-fuchsia-600',
    route: '/loja',
    label: 'Ver Vitrine',
    IconComponent: Store,
  },
];

export default function WelcomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-fuchsia-50">
      {/* Hero */}
      <header className="relative overflow-hidden bg-gradient-to-br from-pink-500 via-rose-500 to-fuchsia-500 text-white">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {['🍫', '🍬', '🧁', '🍩', '🎀', '✨', '🌸', '💝', '🍭', '🎂'].map((e, i) => (
            <span
              key={i}
              className="absolute select-none opacity-20"
              style={{
                fontSize: `${1.5 + (i % 4) * 0.7}rem`,
                top: `${(i * 173) % 90}%`,
                left: `${(i * 137) % 90}%`,
              }}
            >
              {e}
            </span>
          ))}
        </div>

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
              <Candy className="w-7 h-7 text-white" />
            </div>
            <span className="text-4xl font-extrabold tracking-tight">Dulcita</span>
          </div>
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-1.5 text-sm font-medium mb-4">
            <Star size={14} className="fill-yellow-200 stroke-yellow-200" />
            <span>Loja online de doces artesanais</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 drop-shadow-md leading-tight">
            Bem-vinda ao sistema <br />
            <span className="text-yellow-200">Dulcita</span> ✨
          </h1>
          <p className="text-xl text-pink-100 max-w-2xl mx-auto leading-relaxed mb-8">
            Plataforma completa de e-commerce para venda de doces artesanais online. Conheça as telas
            do sistema e explore todas as funcionalidades disponíveis.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              to="/loja"
              className="inline-flex items-center gap-2 bg-white text-pink-600 font-bold px-8 py-3.5 rounded-2xl hover:bg-pink-50 transition-all shadow-xl shadow-pink-700/20"
            >
              <ShoppingBag size={18} />
              Acessar a loja
            </Link>
            <Link
              to="/login"
              className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm text-white font-semibold px-8 py-3.5 rounded-2xl hover:bg-white/30 transition-all border border-white/30"
            >
              Fazer login
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </header>

      {/* Screens Description */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-gray-800 mb-3">Descrição das telas 📱</h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            O sistema Dulcita é composto por 3 telas principais. Explore cada uma delas abaixo.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {screens.map((screen) => (
            <div
              key={screen.id}
              className="bg-white rounded-3xl shadow-md shadow-pink-100 overflow-hidden hover:shadow-lg hover:shadow-pink-200 transition-all duration-300 flex flex-col"
            >
              {/* Card Header */}
              <div className={`bg-gradient-to-br ${screen.color} p-6 text-white text-center`}>
                <div className="text-5xl mb-3">{screen.icon}</div>
                <div className="inline-flex items-center gap-1.5 bg-white/20 rounded-full px-3 py-1 text-xs font-semibold mb-2">
                  Tela {screen.id}
                </div>
                <h3 className="text-xl font-extrabold">{screen.title}</h3>
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col">
                <p className="text-gray-500 text-sm leading-relaxed mb-4">{screen.description}</p>

                <div className={`${screen.lightColor} rounded-2xl p-4 mb-5 border ${screen.borderColor}`}>
                  <p className={`text-xs font-bold uppercase tracking-wide ${screen.textColor} mb-2`}>
                    Campos / Funcionalidades
                  </p>
                  <ul className="space-y-1.5">
                    {screen.features.map((f, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm text-gray-600">
                        <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-br ${screen.color} flex-shrink-0`} />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  to={screen.route}
                  className={`mt-auto flex items-center justify-center gap-2 py-3 bg-gradient-to-r ${screen.color} text-white font-semibold rounded-2xl hover:opacity-90 transition-all shadow-md text-sm`}
                >
                  <screen.IconComponent size={16} />
                  {screen.label}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Tech Stack */}
      <section className="bg-white border-t border-pink-100 py-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-xl font-bold text-gray-700 text-center mb-8">Stack Tecnológico ⚙️</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { name: 'Vite', desc: 'Build tool', emoji: '⚡' },
              { name: 'Shadcn UI', desc: 'Componentes', emoji: '🎨' },
              { name: 'Supabase', desc: 'DB & Auth', emoji: '🗄️' },
              { name: 'Vercel', desc: 'Deploy', emoji: '🚀' },
            ].map((tech, i) => (
              <div key={i} className="bg-rose-50 border border-pink-100 rounded-2xl p-4 text-center">
                <div className="text-3xl mb-2">{tech.emoji}</div>
                <p className="font-bold text-gray-800 text-sm">{tech.name}</p>
                <p className="text-xs text-gray-500">{tech.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 text-center">
        <div className="flex items-center justify-center gap-2 mb-2">
          <span className="text-xl">🍬</span>
          <span className="font-bold text-pink-400">Dulcita</span>
        </div>
        <p className="text-gray-500 text-sm">© 2025 Dulcita – Loja online de doces artesanais</p>
      </footer>
    </div>
  );
}
