import { Wifi, Clock, Shield, Zap, Phone, Mail, MapPin, FileText } from 'lucide-react';
import { useState } from 'react';

function App() {
  const [cpfCnpj, setCpfCnpj] = useState('');

  const handleConsultarFatura = (e: React.FormEvent) => {
    e.preventDefault();
    window.open('https://wa.me/5511951689398?text=Atendimento - Consulta de 2ª Via de Fatura', '_blank');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-white">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Wifi className="w-8 h-8 text-green-600" />
            <h1 className="text-2xl font-bold text-slate-800">Internet NIO</h1>
          </div>
          <nav className="hidden md:flex gap-6">
            <a href="#home" className="text-slate-600 hover:text-green-600 transition">Início</a>
            <a href="#planos" className="text-slate-600 hover:text-green-600 transition">Planos</a>
            <a href="#2via" className="text-slate-600 hover:text-green-600 transition">2ª Via</a>
            <a href="#contato" className="text-slate-600 hover:text-green-600 transition">Contato</a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="py-20 px-4">
        <div className="container mx-auto text-center">
          <h2 className="text-5xl font-bold text-slate-800 mb-6">
            Internet de Alta Velocidade
          </h2>
          <p className="text-xl text-slate-600 mb-8 max-w-2xl mx-auto">
            Conecte-se com a melhor internet da região. Velocidade, estabilidade e suporte de qualidade.
          </p>
          <a
            href="https://wa.me/5511951689398?text=Atendimento"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-green-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-green-700 transition transform hover:scale-105"
          >
            Fale Conosco no WhatsApp
          </a>
        </div>
      </section>

      {/* Diferenciais */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto">
          <h3 className="text-3xl font-bold text-center text-slate-800 mb-12">
            Por que escolher a Internet NIO?
          </h3>
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center p-6 rounded-xl hover:shadow-lg transition">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="w-8 h-8 text-green-600" />
              </div>
              <h4 className="font-semibold text-lg text-slate-800 mb-2">Alta Velocidade</h4>
              <p className="text-slate-600">Navegue, jogue e trabalhe sem travamentos</p>
            </div>

            <div className="text-center p-6 rounded-xl hover:shadow-lg transition">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-green-600" />
              </div>
              <h4 className="font-semibold text-lg text-slate-800 mb-2">Conexão Estável</h4>
              <p className="text-slate-600">Fibra óptica com 99.9% de disponibilidade</p>
            </div>

            <div className="text-center p-6 rounded-xl hover:shadow-lg transition">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-8 h-8 text-green-600" />
              </div>
              <h4 className="font-semibold text-lg text-slate-800 mb-2">Suporte 24/7</h4>
              <p className="text-slate-600">Atendimento sempre que você precisar</p>
            </div>

            <div className="text-center p-6 rounded-xl hover:shadow-lg transition">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Wifi className="w-8 h-8 text-green-600" />
              </div>
              <h4 className="font-semibold text-lg text-slate-800 mb-2">Sem Franquia</h4>
              <p className="text-slate-600">Internet ilimitada de verdade</p>
            </div>
          </div>
        </div>
      </section>

      {/* Planos */}
      <section id="planos" className="py-16 px-4">
        <div className="container mx-auto">
          <h3 className="text-3xl font-bold text-center text-slate-800 mb-12">
            Nossos Planos
          </h3>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="bg-white rounded-xl shadow-lg p-8 hover:transform hover:scale-105 transition">
              <h4 className="text-2xl font-bold text-slate-800 mb-2">Básico</h4>
              <p className="text-4xl font-bold text-green-600 mb-4">100 MB</p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-2 text-slate-600">
                  <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center">
                    <span className="text-white text-xs">✓</span>
                  </div>
                  Download até 100 Mbps
                </li>
                <li className="flex items-center gap-2 text-slate-600">
                  <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center">
                    <span className="text-white text-xs">✓</span>
                  </div>
                  Upload até 100 Mbps
                </li>
                <li className="flex items-center gap-2 text-slate-600">
                  <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center">
                    <span className="text-white text-xs">✓</span>
                  </div>
                  Wi-Fi grátis
                </li>
              </ul>
              <a href="https://wa.me/5511951689398?text=Atendimento" target="_blank" rel="noopener noreferrer" className="block w-full text-center bg-green-100 text-green-800 py-3 rounded-lg font-semibold hover:bg-green-200 transition">
                Contratar
              </a>
            </div>

            <div className="bg-gradient-to-br from-green-600 to-green-700 rounded-xl shadow-xl p-8 transform scale-105 hover:scale-110 transition relative">
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-yellow-400 text-slate-800 px-4 py-1 rounded-full text-sm font-semibold">
                Mais Popular
              </div>
              <h4 className="text-2xl font-bold text-white mb-2">Intermediário</h4>
              <p className="text-4xl font-bold text-white mb-4">300 MB</p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-2 text-white">
                  <div className="w-5 h-5 bg-white rounded-full flex items-center justify-center">
                    <span className="text-green-600 text-xs">✓</span>
                  </div>
                  Download até 300 Mbps
                </li>
                <li className="flex items-center gap-2 text-white">
                  <div className="w-5 h-5 bg-white rounded-full flex items-center justify-center">
                    <span className="text-green-600 text-xs">✓</span>
                  </div>
                  Upload até 300 Mbps
                </li>
                <li className="flex items-center gap-2 text-white">
                  <div className="w-5 h-5 bg-white rounded-full flex items-center justify-center">
                    <span className="text-green-600 text-xs">✓</span>
                  </div>
                  Wi-Fi 5 grátis
                </li>
              </ul>
              <a href="https://wa.me/5511951689398?text=Atendimento" target="_blank" rel="noopener noreferrer" className="block w-full text-center bg-white text-green-600 py-3 rounded-lg font-semibold hover:bg-green-50 transition">
                Contratar
              </a>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-8 hover:transform hover:scale-105 transition">
              <h4 className="text-2xl font-bold text-slate-800 mb-2">Premium</h4>
              <p className="text-4xl font-bold text-green-600 mb-4">600 MB</p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-2 text-slate-600">
                  <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center">
                    <span className="text-white text-xs">✓</span>
                  </div>
                  Download até 600 Mbps
                </li>
                <li className="flex items-center gap-2 text-slate-600">
                  <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center">
                    <span className="text-white text-xs">✓</span>
                  </div>
                  Upload até 600 Mbps
                </li>
                <li className="flex items-center gap-2 text-slate-600">
                  <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center">
                    <span className="text-white text-xs">✓</span>
                  </div>
                  Wi-Fi 6 grátis
                </li>
              </ul>
              <a href="https://wa.me/5511951689398?text=Atendimento" target="_blank" rel="noopener noreferrer" className="block w-full text-center bg-green-100 text-green-800 py-3 rounded-lg font-semibold hover:bg-green-200 transition">
                Contratar
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2ª Via de Fatura */}
      <section id="2via" className="py-16 px-4 bg-white">
        <div className="container mx-auto max-w-2xl">
          <div className="text-center mb-8">
            <FileText className="w-16 h-16 text-green-600 mx-auto mb-4" />
            <h3 className="text-3xl font-bold text-slate-800 mb-4">
              2ª Via de Fatura
            </h3>
            <p className="text-slate-600">
              Digite seu CPF ou CNPJ para consultar e emitir sua segunda via
            </p>
          </div>

          <form onSubmit={handleConsultarFatura} className="bg-slate-50 rounded-xl p-8 shadow-lg">
            <div className="mb-6">
              <label htmlFor="cpfcnpj" className="block text-slate-700 font-semibold mb-2">
                CPF ou CNPJ
              </label>
              <input
                type="text"
                id="cpfcnpj"
                value={cpfCnpj}
                onChange={(e) => setCpfCnpj(e.target.value)}
                placeholder="000.000.000-00 ou 00.000.000/0000-00"
                className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-green-600 focus:border-transparent"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition transform hover:scale-105"
            >
              Consultar Fatura
            </button>

            <div className="mt-6 p-4 bg-green-50 rounded-lg border border-green-200">
              <p className="text-sm text-slate-700">
                <strong>Precisa de ajuda?</strong> Entre em contato com nosso suporte pelo WhatsApp
              </p>
            </div>
          </form>
        </div>
      </section>

      {/* Contato */}
      <section id="contato" className="py-16 px-4">
        <div className="container mx-auto max-w-4xl">
          <h3 className="text-3xl font-bold text-center text-slate-800 mb-12">
            Entre em Contato
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl shadow-lg p-6 text-center hover:transform hover:scale-105 transition">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="w-8 h-8 text-green-600" />
              </div>
              <h4 className="font-semibold text-lg text-slate-800 mb-2">WhatsApp</h4>
              <a href="https://wa.me/5511951689398?text=Atendimento" target="_blank" rel="noopener noreferrer" className="text-green-600 hover:underline">
                (11) 95168-9398
              </a>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6 text-center hover:transform hover:scale-105 transition">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="w-8 h-8 text-green-600" />
              </div>
              <h4 className="font-semibold text-lg text-slate-800 mb-2">E-mail</h4>
              <a href="mailto:contato@internetnio.com.br" className="text-green-600 hover:underline">
                contato@internetnio.com.br
              </a>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6 text-center hover:transform hover:scale-105 transition">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-8 h-8 text-green-600" />
              </div>
              <h4 className="font-semibold text-lg text-slate-800 mb-2">Endereço</h4>
              <p className="text-slate-600">
                São Paulo, SP
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-800 text-white py-8 px-4">
        <div className="container mx-auto text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Wifi className="w-6 h-6" />
            <span className="text-xl font-bold">Internet NIO</span>
          </div>
          <p className="text-slate-400">
            © 2025 Internet NIO. Todos os direitos reservados.
          </p>
        </div>
      </footer>

      {/* WhatsApp Floating Button */}
      <a
        href="https://wa.me/5511951689398?text=Atendimento"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 bg-green-500 text-white w-16 h-16 rounded-full shadow-2xl flex items-center justify-center hover:bg-green-600 transition transform hover:scale-110 z-50"
        aria-label="WhatsApp"
      >
        <Phone className="w-8 h-8" />
      </a>
    </div>
  );
}

export default App;
